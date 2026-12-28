import { useId, useState } from 'react'
import type { DeliveryPartner, ProximityContent } from '../../../data/types'
import { cx } from '../../../utils/cx'
import { concierge } from '../../../data/concierge'
import { ui } from '../../../data/ui'
import { useWhatsApp } from '../../../features/whatsapp/WhatsAppContext'
import { withRef } from '../../../utils/links'
import { Button } from '../../ui/Button/Button'
import { ButtonLink } from '../../ui/Button/ButtonLink'
import { Eyebrow } from '../../ui/Eyebrow/Eyebrow'
import { Icon } from '../../ui/Icon/Icon'
import { Section } from '../../ui/Section/Section'
import styles from './ProximityHub.module.css'

interface ProximityHubProps {
  /** Anchor id for in-page navigation. */
  id?: string
  content: ProximityContent
  parkingMapUrl: string
  partners: DeliveryPartner[]
}

type Where = 'unknown' | 'inside' | 'outside'

/** "Take it home": our own delivery (Bu Shaghara only, with a quick check), delivery apps, and where to find us. */
export function ProximityHub({ id, content, parkingMapUrl, partners }: ProximityHubProps) {
  const whatsapp = useWhatsApp()
  const { ownDelivery, location, parking } = content
  const [where, setWhere] = useState<Where>('unknown')
  const [distanceKm, setDistanceKm] = useState(ownDelivery.distance.min)
  const sliderId = useId()
  const radius = ownDelivery.radiusKm
  // With a radius set, the slider decides; otherwise the visitor says whether they are in Bu Shaghara.
  const result: Where = radius === undefined ? where : distanceKm <= radius ? 'inside' : 'outside'

  return (
    <Section id={id} tone="low" spacing="xl" className={styles.section} aria-labelledby="proximity-title">
      <div className={styles.card}>
        <div className={styles.story}>
          <Eyebrow icon={content.eyebrow.icon}>{content.eyebrow.label}</Eyebrow>
          <div>
            <h2 id="proximity-title" className={cx('type-headline-lg', styles.title)}>
              {content.title}
            </h2>
            <p className={cx('type-body-md', styles.description)}>{content.description}</p>
          </div>

          <div className={styles.calculator}>
            <h3 className={cx('type-label-md', styles.distanceLabel)}>{ownDelivery.title}</h3>
            {radius === undefined ? (
              <div role="group" aria-label={ownDelivery.question} className={styles.choice}>
                <span className={cx('type-body-md', styles.question)}>{ownDelivery.question}</span>
                <div className={styles.choiceButtons}>
                  <button
                    type="button"
                    className={cx('type-label-md', styles.choiceButton)}
                    aria-pressed={where === 'inside'}
                    onClick={() => setWhere('inside')}
                  >
                    {ownDelivery.yes}
                  </button>
                  <button
                    type="button"
                    className={cx('type-label-md', styles.choiceButton)}
                    aria-pressed={where === 'outside'}
                    onClick={() => setWhere('outside')}
                  >
                    {ownDelivery.no}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.calculatorHead}>
                  <label htmlFor={sliderId} className={cx('type-body-md', styles.question)}>
                    {ownDelivery.distance.label}
                  </label>
                  <output htmlFor={sliderId} className={cx('type-headline-sm', styles.distanceValue)}>
                    {distanceKm.toFixed(1)} {ownDelivery.distance.unit}
                  </output>
                </div>
                <input
                  id={sliderId}
                  type="range"
                  min={ownDelivery.distance.min}
                  max={radius * 2}
                  step={ownDelivery.distance.step}
                  value={distanceKm}
                  onChange={(event) => setDistanceKm(Number(event.target.value))}
                  className={styles.range}
                />
              </>
            )}

            {result !== 'unknown' && (
              <div className={styles.result} aria-live="polite">
                <p className={cx('type-label-md', styles.resultTitle)}>
                  {result === 'inside' ? ownDelivery.inside.title : ownDelivery.outside.title}
                </p>
                <p className="type-body-sm">
                  {result === 'inside' ? ownDelivery.inside.text : ownDelivery.outside.text}
                </p>
                {result === 'inside' && (
                  <Button
                    size="sm"
                    className={styles.resultAction}
                    onClick={() => whatsapp.send(withRef(ownDelivery.inside.action.message, concierge.intents.order.code))}
                  >
                    <Icon name={ownDelivery.inside.action.icon} size="md" tone="accent" />
                    <span>{ownDelivery.inside.action.label}</span>
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className={styles.partners}>
            <h3 className={cx('type-label-md', styles.distanceLabel)}>{content.partners.title}</h3>
            <p className={cx('type-body-sm', styles.description)}>{content.partners.description}</p>
            <ul className={styles.partnerGrid}>
              {partners.map((partner) => (
                <li key={partner.name} className={styles.partnerCard}>
                  <span className={cx('type-label-md', styles.partnerName)}>
                    {partner.name}
                    {partner.general && `: ${ui.partnerGeneralNote}`}
                  </span>
                  <span className={styles.partnerActions}>
                    {partner.whatsapp && (
                      <Button variant="secondary" size="sm" onClick={whatsapp.catalogue}>
                        <span>
                          {content.partners.openLabel} {partner.name}
                        </span>
                        <Icon name="chat" size="sm" />
                      </Button>
                    )}
                    {partner.href && (
                      <ButtonLink href={partner.href} variant="secondary" size="sm" external>
                        <span>
                          {content.partners.openLabel} {partner.name}
                        </span>
                        <Icon name="open_in_new" size="sm" />
                      </ButtonLink>
                    )}
                    {partner.app?.ios && (
                      <ButtonLink href={partner.app.ios} variant="ghost" size="sm" external>
                        <span>{content.partners.appLabel.ios}</span>
                      </ButtonLink>
                    )}
                    {partner.app?.android && (
                      <ButtonLink href={partner.app.android} variant="ghost" size="sm" external>
                        <span>{content.partners.appLabel.android}</span>
                      </ButtonLink>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.aside}>
          <div className={styles.map}>
            <div className={styles.mapOverlay}>
              <p className={styles.pin}>
                <Icon name={location.icon} size="2xl" tone="accent" />
                <span className={styles.pinText}>
                  <span className={cx('type-label-md', styles.pinTitle)}>{location.title}</span>
                  <span className={cx('type-body-sm', styles.pinSubtitle)}>{location.subtitle}</span>
                </span>
              </p>
            </div>
          </div>

          <div className={styles.parking}>
            <p className={styles.parkingMain}>
              <Icon name={parking.icon} size="lg" tone="accent" />
              <span className={styles.pinText}>
                <span className={cx('type-body-sm', styles.parkingTitle)}>{parking.title}</span>
                <span className={cx('type-label-sm', styles.pinSubtitle)}>{parking.subtitle}</span>
              </span>
            </p>
            <a
              href={parkingMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cx('type-label-sm', styles.parkingLink)}
            >
              <Icon name={parking.action.icon} size="sm" />
              <span>{parking.action.label}</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
