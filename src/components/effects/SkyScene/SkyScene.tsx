import { type RefObject, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { SkySceneContent } from "../../../data/types";
import { moodOf, CALM_MOOD, type Weather } from "../../../utils/weather";
import { WeatherLayer } from "../WeatherLayer/WeatherLayer";
import {
  parseHourOverride,
  SKY_KEYS,
  skyAt,
  sunTimes,
  zonedNow,
  type SkyState,
} from "../../../utils/sky";
import styles from "./SkyScene.module.css";

interface SkySceneProps {
  content: SkySceneContent;
  /** IANA zone the sky follows (never the visitor's own). */
  timeZone: string;
  /** Pin the sky to a minute of the day (debug panel). Null follows the real clock. */
  minuteOverride?: number | null;
  /** Current weather. Omit (or clear sky) for the plain time-of-day sky. */
  weather?: Weather | null;
  /** Optional element the sun's arc is centred on (the hero showcase), so dawn and dusk land in view. */
  focusRef?: RefObject<HTMLElement | null>;
}

const TWEEN_MS = 2400;
const MINUTE_MS = 60_000;
/** A position change larger than this is a wrap-around (e.g. moon resetting), so it snaps. */
const SNAP = 0.25;

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

/**
 * Fixed, decorative Sharjah skyline behind the page: Kerala on the left, the castle in the centre,
 * Arabian architecture on the right. Sun and moon follow real sunrise and sunset for Sharjah.
 * Updates once a minute with a slow ease; under reduced motion it draws one still frame.
 */
export function SkyScene({
  content,
  timeZone,
  minuteOverride = null,
  weather = null,
  focusRef,
}: SkySceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  /** Unique per instance: the scene can appear twice on a page (window and backdrop). */
  const uid = useId().replace(/:/g, "");
  /** Portrait screens crop the scene to its centre; everything else shows the whole scene. */
  const [portrait, setPortrait] = useState(false);
  const { latitude, longitude, stars } = content;
  const mood = useMemo(
    () => (weather ? moodOf(weather) : CALM_MOOD),
    [weather],
  );

  /* Weather numbers for CSS: tint, dimmed sun and moon, palm sway. Eased by CSS transitions. */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.style.setProperty("--wx-cloud", mood.cloud.toFixed(3));
    root.style.setProperty("--wx-rain", mood.rain.toFixed(3));
    root.style.setProperty("--wx-wind", mood.wind.toFixed(3));
    root.style.setProperty("--wx-heat", mood.heat.toFixed(3));
  }, [mood]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const devHour = import.meta.env.DEV
      ? parseHourOverride(new URLSearchParams(location.search).get("hour"))
      : null;
    const override = minuteOverride ?? devHour;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shown: SkyState | null = null;
    let frame = 0;
    let timer = 0;

    const write = (state: SkyState) => {
      shown = state;
      for (const key of SKY_KEYS)
        root.style.setProperty(`--sky-${key}`, state[key].toFixed(4));
    };

    const target = (): SkyState => {
      const now = zonedNow(timeZone);
      const times = sunTimes(now.year, now.month, now.day, latitude, longitude);
      return skyAt(override ?? now.minute, times);
    };

    const move = (to: SkyState) => {
      cancelAnimationFrame(frame);
      if (!shown || reduceMotion.matches) return write(to);
      const from = shown;
      const start = performance.now();
      const step = (time: number) => {
        const k = easeInOut(Math.min(1, (time - start) / TWEEN_MS));
        const next = { ...to };
        for (const key of SKY_KEYS) {
          const jump =
            key.startsWith("sun") || key.startsWith("moon")
              ? Math.abs(to[key] - from[key]) > SNAP
              : false;
          next[key] = jump ? to[key] : from[key] + (to[key] - from[key]) * k;
        }
        write(next);
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
      timer = 0;
    };
    const run = () => {
      stop();
      move(target());
      if (override === null && !reduceMotion.matches)
        timer = window.setInterval(() => move(target()), MINUTE_MS);
    };
    const onVisibility = () => {
      root.dataset.paused = String(document.hidden);
      if (document.hidden) stop();
      else run();
    };

    write(target());
    run();
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", run);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", run);
    };
  }, [timeZone, latitude, longitude, minuteOverride]);

  /* Fit: whole scene on landscape, centre crop on portrait; the sun's arc follows the visible width. */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const fit = () => {
      const aspect = root.clientWidth / Math.max(1, root.clientHeight);
      const isPortrait = aspect < 1;
      setPortrait(isPortrait);
      const visible = isPortrait ? 500 * aspect : 800;
      let centre = 400;
      let half = visible * 0.42;
      const focus = focusRef?.current;
      if (focus) {
        // Centre the sun's arc on the focus element, narrowed so dawn and dusk stay inside the screen.
        const rootBox = root.getBoundingClientRect();
        const box = focus.getBoundingClientRect();
        const scale = isPortrait ? rootBox.height / 500 : Math.min(rootBox.width / 800, rootBox.height / 500);
        const offset = (rootBox.width - 800 * scale) / 2;
        const toUnits = (px: number) => (px - offset) / scale;
        centre = toUnits(box.left + box.width / 2 - rootBox.left);
        const room = Math.min(centre - toUnits(0), toUnits(rootBox.width) - centre);
        half = Math.min(half, Math.max(room * 0.84, 60));
      }
      root.style.setProperty("--arc-x0", String(centre - half));
      root.style.setProperty("--arc-span", String(half * 2));
    };
    fit();
    // The focus element attaches after this effect runs, so measure once more on the next frame.
    const settle = focusRef ? requestAnimationFrame(fit) : 0;
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(settle);
      window.removeEventListener("resize", fit);
    };
  }, [focusRef]);

  return (
    <div ref={rootRef} className={styles.scene} aria-hidden="true">
      {/* The sky keeps its own night/day colours whatever the page theme, so it reads the same in both. */}
      <div className={styles.layer} data-theme="dark">
        <div className={styles.night} />
        <div className={styles.day} />
        <div className={styles.twilight} />

        <div className={styles.stars}>
          {stars.map((star) => (
            <span
              key={`${star.x}-${star.y}`}
              className={styles.star}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size * 2,
                height: star.size * 2,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>

        <svg
          className={styles.land}
          viewBox="0 0 800 500"
          preserveAspectRatio={portrait ? "xMidYMax slice" : "xMidYMax meet"}
          focusable="false"
        >
          <defs>
            <radialGradient id={`${uid}-glow`}>
              <stop offset="0" className={styles.glowStop} />
              <stop offset="1" className={styles.glowStop} stopOpacity="0" />
            </radialGradient>
            <mask
              id={`${uid}-moon-mask`}
              maskUnits="userSpaceOnUse"
              x="-30"
              y="-30"
              width="60"
              height="60"
            >
              <rect x="-30" y="-30" width="60" height="60" fill="white" />
              <circle cx="9" cy="-5" r="20" fill="black" />
            </mask>
            <path
              id={`${uid}-far`}
              d="M-1600 388 L0 395 Q160 360 320 388 T640 380 T800 386 L2400 392 V500 H-1600Z"
            />
            <g id={`${uid}-land`}>
              {/* Kerala: palms and a steep tiled roof */}
              <path d="M70 500 Q82 420 96 330 L101 331 Q90 420 82 500Z" />
              <path
                className={styles.frondA}
                d="M98 332 q-40 -6 -70 18 q34 -12 66 -10Z M98 332 q-22 -30 -62 -36 q38 16 58 40Z M98 332 q10 -36 44 -52 q-24 26 -38 54Z M98 332 q40 -10 72 10 q-36 -6 -68 -4Z M98 332 q30 16 46 46 q-22 -24 -48 -40Z"
              />
              <path d="M150 500 Q158 440 168 382 L172 383 Q164 440 158 500Z" />
              <path
                className={styles.frondB}
                d="M170 384 q-32 -4 -56 14 q28 -10 54 -8Z M170 384 q-14 -26 -46 -30 q30 12 44 32Z M170 384 q10 -28 38 -40 q-20 20 -32 42Z M170 384 q32 -6 56 10 q-28 -4 -54 -2Z"
              />
              <path d="M190 500 V440 L262 392 L334 440 V500Z" />
              <path
                className={styles.roof}
                d="M176 446 L262 386 L348 446 L340 450 L262 396 L184 450Z"
              />
              {/* Centre: crenellated castle front */}
              <path d="M330 500 V378 H352 V362 H364 V378 H382 V362 H394 V378 H406 V362 H418 V378 H436 V362 H448 V378 H470 V500Z" />
              {/* Arabian: wind tower and arcade */}
              <path d="M520 500 V430 H640 V500Z" />
              <path d="M600 430 V330 H636 V430Z" />
              <path d="M594 330 H642 V322 H594Z" />
              <path d="M660 500 V420 H780 V500Z" />
              <path d="M-1600 470 H0 Q400 452 800 470 H2400 V500 H-1600Z" />
            </g>
          </defs>

          <path className={styles.arc} d="M0 430 Q0.5 -210 1 430" />
          <g className={styles.sun}>
            <circle r="70" fill={`url(#${uid}-glow)`} opacity="0.5" />
            <circle r="26" className={styles.sunDisc} />
          </g>
          <g className={styles.moon}>
            <circle r="20" mask={`url(#${uid}-moon-mask)`} />
          </g>

          <use href={`#${uid}-far`} className={styles.farNight} />
          <use href={`#${uid}-far`} className={styles.farDay} />
          <use href={`#${uid}-land`} className={styles.landNight} />
          <use href={`#${uid}-land`} className={styles.landDay} />

          <g className={styles.openings}>
            <rect x="606" y="340" width="5" height="34" />
            <rect x="615" y="340" width="5" height="34" />
            <rect x="624" y="340" width="5" height="34" />
            <path d="M374 500 V430 Q400 396 426 430 V500Z" />
            <path d="M534 500 V462 Q548 440 562 462 V500Z" />
            <path d="M576 500 V462 Q590 440 604 462 V500Z" />
            <path d="M674 500 V458 Q690 436 706 458 V500Z" />
            <path d="M720 500 V458 Q736 436 752 458 V500Z" />
            <rect x="246" y="452" width="32" height="48" rx="2" />
          </g>

          <g className={styles.lamps}>
            <circle cx="400" cy="440" r="34" fill={`url(#${uid}-glow)`} />
            <circle cx="400" cy="440" r="5" className={styles.glowStop} />
            <circle cx="548" cy="468" r="18" fill={`url(#${uid}-glow)`} />
            <circle cx="590" cy="468" r="18" fill={`url(#${uid}-glow)`} />
            <circle cx="690" cy="464" r="18" fill={`url(#${uid}-glow)`} />
            <circle cx="736" cy="464" r="18" fill={`url(#${uid}-glow)`} />
            <circle cx="262" cy="470" r="22" fill={`url(#${uid}-glow)`} />
          </g>
        </svg>

        <div className={styles.overcast} />
        <div className={styles.warm} />
      </div>
      <WeatherLayer mood={mood} />
    </div>
  );
}
