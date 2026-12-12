import { useCallback, useEffect, useRef, useState } from 'react'
import type { AmbientAudioSource } from '../../data/types'

/*
 * Background music.
 *
 * Browsers only allow sound after the visitor has interacted with the page (or when the
 * site has earned autoplay, e.g. Chrome's media engagement). So we try to play on load;
 * if the browser refuses, playback starts on the first tap, click or key press.
 * The visitor's choice (on/off) is remembered in this browser only.
 */
const STORAGE_KEY = 'asian-castle:ambient-audio:v1'
const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchend'] as const
const FADE_MS = 1200
/** Clicks on elements carrying this attribute are the toggle itself, not an unlock gesture. */
const AMBIENT_TOGGLE_ATTR = 'data-ambient-toggle'

function loadEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

function saveEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
  } catch {
    // Storage unavailable: the choice holds for this visit.
  }
}

/** First source this browser can decode. */
function pickSource(sources: AmbientAudioSource[]): string | undefined {
  const probe = document.createElement('audio')
  return (sources.find((source) => probe.canPlayType(source.type) !== '') ?? sources.at(-1))?.src
}

export function useAmbientAudio(sources: AmbientAudioSource[], volume: number) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [enabled, setEnabled] = useState(loadEnabled)

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return false
    if (!audio.paused) return true
    cancelAnimationFrame(fadeRef.current)
    audio.volume = 0
    try {
      await audio.play()
    } catch {
      return false // Blocked until the visitor interacts.
    }
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / FADE_MS))
      audio.volume = volume * t
      if (t < 1) fadeRef.current = requestAnimationFrame(step)
    }
    fadeRef.current = requestAnimationFrame(step)
    return true
  }, [volume])

  // Create the element once; it is never attached to the DOM.
  useEffect(() => {
    const src = pickSource(sources)
    if (!src) return
    const audio = new Audio()
    audio.loop = true
    audio.preload = 'none'
    audio.src = src
    audioRef.current = audio

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      cancelAnimationFrame(fadeRef.current)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audioRef.current = null
    }
  }, [sources])

  // While enabled: try now, otherwise on the first interaction.
  useEffect(() => {
    if (!enabled) return
    let done = false
    const unlock = (event: Event) => {
      if (done) return
      if (event.target instanceof Element && event.target.closest(`[${AMBIENT_TOGGLE_ATTR}]`)) return
      void play().then((ok) => {
        if (ok) stop()
      })
    }
    const stop = () => {
      done = true
      UNLOCK_EVENTS.forEach((type) => window.removeEventListener(type, unlock, true))
    }
    UNLOCK_EVENTS.forEach((type) => window.addEventListener(type, unlock, true))
    void play().then((ok) => {
      if (ok) stop()
    })
    return stop
  }, [enabled, play])

  // Pause while the tab is hidden; resume when the visitor returns.
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current
      if (!audio || !enabled) return
      if (document.hidden) audio.pause()
      else void play()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [enabled, play])

  /** Turns music off when it is audible, on otherwise (including when still blocked). */
  const toggle = useCallback(() => {
    const next = !playing
    if (!next) {
      cancelAnimationFrame(fadeRef.current)
      audioRef.current?.pause()
    } else {
      void play()
    }
    setEnabled(next)
    saveEnabled(next)
  }, [playing, play])

  return { playing, toggle }
}
