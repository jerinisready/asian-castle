import { useMemo } from 'react'
import { encodeQr } from '../../utils/qr'
import styles from './WhatsApp.module.css'

interface QrCodeProps {
  text: string
  alt: string
}

/** QR code as one SVG path. Always dark on light, with the quiet zone scanners need, whatever the theme. */
export function QrCode({ text, alt }: QrCodeProps) {
  const matrix = useMemo(() => encodeQr(text), [text])
  if (!matrix) return null
  const quiet = 4
  const size = matrix.length + quiet * 2
  const path = matrix
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x + quiet} ${y + quiet}h1v1h-1z` : '')))
    .join('')
  return (
    <svg
      className={styles.qr}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={alt}
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} className={styles.qrLight} />
      <path d={path} className={styles.qrDark} />
    </svg>
  )
}
