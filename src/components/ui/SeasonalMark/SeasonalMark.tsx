import type { SeasonalMoment } from '../../../data/types'

/** Small line drawings for the seasonal greetings. They take the colour of the text around them. */
export function SeasonalMark({ mark }: { mark: SeasonalMoment['mark'] }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  }
  switch (mark) {
    case 'crescent':
      return (
        <svg {...common}>
          <path d="M22 5a11 11 0 1 0 5 19 9 9 0 0 1-5-19Z" />
          <path d="m25 7 .8 1.8 1.8.8-1.8.8L25 12.2l-.8-1.8-1.8-.8 1.8-.8Z" />
        </svg>
      )
    case 'lantern':
      return (
        <svg {...common}>
          <path d="M16 3v4M12 7h8M11 10h10l2 9-7 6-7-6Z" />
          <path d="M16 10v15M13 25l3 4 3-4" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="m16 4 2.4 7.6L26 14l-7.6 2.4L16 24l-2.4-7.6L6 14l7.6-2.4Z" />
          <path d="m25 22 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />
        </svg>
      )
    case 'bloom':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="3" />
          <path d="M16 13c-3-4-3-8 0-10 3 2 3 6 0 10ZM16 19c3 4 3 8 0 10-3-2-3-6 0-10ZM13 16c-4 3-8 3-10 0 2-3 6-3 10 0ZM19 16c4-3 8-3 10 0-2 3-6 3-10 0Z" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="m16 4 3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L16 22l-7 3.8 1.3-7.9-5.7-5.6 7.9-1.1Z" />
        </svg>
      )
  }
}
