import type { BookingTimes } from '../../../utils/booking'

/** The options of an arrival-time list, grouped by meal. */
export function TimeOptions({ groups, none }: { groups: BookingTimes[]; none: string }) {
  if (!groups.length) return <option value="">{none}</option>
  return groups.map((group) => (
    <optgroup key={group.period} label={group.period}>
      {group.times.map((time) => (
        <option key={time} value={time}>
          {time}
        </option>
      ))}
    </optgroup>
  ))
}
