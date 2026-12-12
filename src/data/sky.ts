import type { SkyDebugContent, SkySceneContent } from './types'

/** Living Sharjah skyline behind the page. Decorative, so it carries no spoken label. */
export const skyScene: SkySceneContent = {
  latitude: 25.3463,
  longitude: 55.4209,
  stars: [
    { x: 11, y: 8, size: 2, delay: 0 },
    { x: 26, y: 22, size: 1, delay: 1.4 },
    { x: 41, y: 9, size: 2, delay: 2.6 },
    { x: 59, y: 18, size: 1, delay: 0.8 },
    { x: 75, y: 10, size: 2, delay: 3.2 },
    { x: 90, y: 24, size: 1, delay: 1.9 },
    { x: 20, y: 36, size: 1, delay: 2.2 },
    { x: 68, y: 33, size: 2, delay: 0.4 },
    { x: 85, y: 41, size: 1, delay: 3.6 },
    { x: 5, y: 28, size: 1, delay: 1.1 },
    { x: 50, y: 30, size: 1, delay: 2.9 },
    { x: 34, y: 44, size: 1, delay: 0.6 },
    { x: 95, y: 7, size: 1, delay: 2.0 },
    { x: 62, y: 5, size: 1, delay: 3.0 },
  ],
}

/** Developer panel, opened with ?debug=hustle. Not linked from anywhere. */
export const skyDebug: SkyDebugContent = {
  title: 'Sky debug',
  clockLabel: 'Sharjah time',
  sunriseLabel: 'Sunrise',
  sunsetLabel: 'Sunset',
  sliderLabel: 'Move through the day',
  realTime: 'Real time',
  play: 'Play the day',
  pause: 'Pause',
  minimise: 'Minimise',
  expand: 'Open sky debug',
}
