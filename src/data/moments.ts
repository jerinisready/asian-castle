import type { DaypartContent, SeasonsContent } from './types'
import { menuItems } from './menu'

/*
 * Words for the hour, and seasonal moments. Everything here is copy or dates; the rules that pick them are in
 * src/utils/moments.ts. Nothing in this file may promise an offer or hours the client has not confirmed.
 *
 * STILL TO CONFIRM WITH THE CLIENT:
 * - what is served between 11 AM and 12 PM, and after 11 PM (the menu has no windows there);
 * - any real festival offer or changed hours (fill `offer` / `hours` on the moment);
 * - each year's moon-based dates (Ramadan, Eid al-Fitr, Eid al-Adha) and Onam and Vishu.
 */

/** The first start and last end among a chapter's serving windows, in minutes after midnight. */
function span(chapter: string): { from: number; to: number } {
  const windows = menuItems.filter((item) => item.chapter === chapter)
  return { from: Math.min(...windows.map((item) => item.from)), to: Math.max(...windows.map((item) => item.to)) }
}

const breakfast = span('morning')
const lunch = span('kerala')
const hotCups = span('hot')
const grill = span('grill')

/** The day's turning points, taken from the menu so the words always match what is actually served. */
export const dayBoundaries = {
  breakfastFrom: breakfast.from,
  breakfastTo: breakfast.to,
  lunchFrom: lunch.from,
  chaiFrom: hotCups.from,
  grillFrom: grill.from,
  grillTo: grill.to,
}

export const dayparts: DaypartContent = {
  beforeBreakfast: 'Breakfast starts at {breakfastFrom}',
  breakfast: 'Breakfast is on until {breakfastTo}',
  beforeLunch: 'Lunch starts at {lunchFrom}',
  lunch: 'Lunch is being served',
  chai: 'Chai time: hot cups are ready',
  grill: 'The charcoal grill is lit',
  late: 'We are open till {closes}',
  closed: 'We open at {opens}',
  closedTomorrow: 'We open tomorrow at {opens}',
  elsewhere: 'It is {time} in Sharjah',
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
      // The client enters each year's dates, e.g. { from: '2027-02-08', to: '2027-03-09' }.
      dates: [],
      iftar: true,
    },
    {
      id: 'eid-al-fitr',
      label: 'Eid al-Fitr',
      mark: 'lantern',
      greeting: 'Eid Mubarak.',
      dates: [],
    },
    {
      id: 'eid-al-adha',
      label: 'Eid al-Adha',
      mark: 'lantern',
      greeting: 'Eid Mubarak.',
      dates: [],
    },
    {
      id: 'onam',
      label: 'Onam',
      mark: 'bloom',
      greeting: 'Happy Onam.',
      dates: [],
    },
    {
      id: 'vishu',
      label: 'Vishu',
      mark: 'bloom',
      greeting: 'Happy Vishu.',
      dates: [],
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
