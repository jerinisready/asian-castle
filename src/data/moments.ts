import type { DaypartContent, SeasonsContent } from './types'
import { menuItems } from './menu'

/*
 * Words for the hour, and seasonal moments. Everything here is copy or dates; the rules that pick them are in
 * src/utils/moments.ts. Nothing in this file may promise an offer or hours the client has not confirmed.
 *
 * DECIDED BY THE OWNER (13 Dec 2026):
 * - whatever is served at 11 PM carries on to closing (2 AM or midnight, by day), so the grill line runs to close;
 * - there are no festival offers; `hours` stays empty unless the hours really change;
 * - Ramadan, Eid and similar dates are TENTATIVE (the moon decides): enter them each year and expect a day's shift.
 * STILL TO CONFIRM: that hot cups are served from 7 AM and breakfast until 12 PM.
 */

/** The first start and last end among a chapter's serving windows, in minutes after midnight. */
function span(chapter: string): { from: number; to: number } {
  const windows = menuItems.filter((item) => item.chapter === chapter)
  return { from: Math.min(...windows.map((item) => item.from)), to: Math.max(...windows.map((item) => item.to)) }
}

const breakfast = span('morning')
const lunch = span('kerala')
const grill = span('grill')

/** When the hour's line turns to chai. Hot cups are served all day; this is only the afternoon habit. */
const CHAI_FROM = 15 * 60

/** The day's turning points, taken from the menu so the words always match what is actually served. */
export const dayBoundaries = {
  breakfastFrom: breakfast.from,
  breakfastTo: breakfast.to,
  lunchFrom: lunch.from,
  chaiFrom: CHAI_FROM,
  grillFrom: grill.from,
  grillTo: grill.to,
}

export const dayparts: DaypartContent = {
  beforeBreakfast: 'Hot cups are ready. Breakfast starts at {breakfastFrom}',
  breakfast: 'Breakfast is on until {breakfastTo}',
  beforeLunch: 'Lunch starts at {lunchFrom}',
  lunch: 'Lunch is being served',
  chai: 'Chai time: hot cups are ready',
  grill: 'The charcoal grill is lit',
  late: 'The charcoal grill stays lit till {closes}',
  closed: 'We open at {opens}',
  closedTomorrow: 'We open tomorrow at {opens}',
  elsewhere: 'It is {time} in Sharjah',
}

/** Shown in the last half hour before the menu (or the door) changes. {min} is the minutes left. */
export const changeovers = {
  withinMinutes: 30,
  menu: [
    { at: breakfast.from, text: 'Breakfast starts in {min} min' },
    { at: breakfast.to, text: 'Breakfast ends and lunch starts in {min} min' },
    { at: 15 * 60, text: 'Lunch meals finish in {min} min' },
    { at: grill.from, text: 'Biriyani finishes and the charcoal grill starts in {min} min' },
  ],
  opening: 'We open in {min} min',
  closing: 'We close in {min} min',
}

export const seasons: SeasonsContent = {
  iftarLine: 'Iftar in Sharjah around {time}',
  weatherNote: {
    hot: 'It is {temp}°C in Sharjah, so cool drinks come first.',
    cool: 'It is {temp}°C in Sharjah, so hot cups and soups come first.',
    rain: 'It is raining in Sharjah, so hot cups and soups come first.',
  },
  moments: [
    {
      id: 'national-day',
      label: 'UAE National Day',
      mark: 'star',
      greeting: 'Happy UAE National Day from all of us.',
      dates: [],
      yearly: { month: 12, day: 2, lengthDays: 2, leadDays: 2 },
    },
    {
      id: 'ramadan',
      label: 'Ramadan',
      mark: 'crescent',
      greeting: 'Ramadan Kareem.',
      // Tentative until the moon is sighted. e.g. { from: '2027-02-08', to: '2027-03-09' }.
      dates: [],
      tentative: true,
      iftar: true,
    },
    {
      id: 'eid-al-fitr',
      label: 'Eid al-Fitr',
      mark: 'lantern',
      greeting: 'Eid Mubarak.',
      dates: [],
      tentative: true,
    },
    {
      id: 'eid-al-adha',
      label: 'Eid al-Adha',
      mark: 'lantern',
      greeting: 'Eid Mubarak.',
      dates: [],
      tentative: true,
    },
    {
      id: 'onam',
      label: 'Onam',
      mark: 'bloom',
      greeting: 'Happy Onam.',
      dates: [],
      tentative: true,
    },
    {
      id: 'vishu',
      label: 'Vishu',
      mark: 'bloom',
      greeting: 'Happy Vishu.',
      dates: [],
      tentative: true,
    },
    {
      id: 'new-year',
      label: 'New Year',
      mark: 'sparkle',
      greeting: 'Wishing you a happy New Year.',
      dates: [],
      yearly: { month: 12, day: 31, lengthDays: 2, leadDays: 3 },
    },
  ],
}
