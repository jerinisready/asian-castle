/*
 * UAE public holidays, as Sharjah calendar dates ("YYYY-MM-DD"). The client fills this in every year:
 * the Eids and other moon-based dates move, so nothing is guessed here. While a year is empty the site
 * does not claim holiday hours automatically and simply uses the normal weekday hours.
 * On a listed date the restaurant trades 7:00 AM to 2:00 AM the next day (site.publicHolidayWindow).
 */
export const publicHolidays: string[] = [
  '2027-01-01',
  '2027-03-09',
  '2027-03-10',
  '2027-03-11',
  '2027-05-15',
  '2027-05-16',
  '2027-05-17',
  '2027-05-18',
  '2027-06-06',
  '2027-08-14',
  '2027-12-02',
  '2027-12-03',
];
