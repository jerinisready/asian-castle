/*
 * UAE public holidays, as Sharjah calendar dates ("YYYY-MM-DD"). The client fills this in every year:
 * the Eids and other moon-based dates move, so nothing is guessed here. While a year is empty the site
 * does not claim holiday hours automatically and simply uses the normal weekday hours.
 * On a listed date the restaurant trades 7:00 AM to 2:00 AM the next day (site.publicHolidayWindow).
 */
export const publicHolidays: string[] = [
  // '2027-03-09',
]
