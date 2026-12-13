import { footer } from './site'
import type { KeralaTodayContent } from './types'

/*
 * "Kerala today": the weather back home, beside the story. Same free Open-Meteo source as the Sharjah sky, so the
 * same attribution applies. No air-quality, flood or warning data is shown, and none is invented.
 * TO CONFIRM: which Kerala town to name (until then: "Central Kerala"). Coordinates are central Kerala, 9.45 N 76.65 E.
 */
export const keralaToday: KeralaTodayContent = {
  eyebrow: { icon: 'water', label: 'Kerala Today' },
  title: 'The sky back home',
  place: 'Central Kerala',
  latitude: 9.45,
  longitude: 76.65,
  tempLabel: 'Now',
  feelsLabel: 'Feels like',
  sky: {
    clear: 'Clear skies',
    cloudy: 'Cloudy',
    fog: 'Misty',
    drizzle: 'Light rain',
    rain: 'Rain',
    showers: 'Showers',
    storm: 'Thunderstorm',
  },
  rainLine: 'It is raining there right now.',
  credit: footer.weatherCredit,
}
