import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSiteContent } from '../lib/SiteContentContext'
import './EngagementCountdown.css'

function getRemaining(engagementDate) {
  const now = new Date()
  const diffMs = Math.max(0, engagementDate - now)

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, done: diffMs <= 0 }
}

export default function EngagementCountdown() {
  const { content } = useSiteContent()
  const { engagement } = content
  const engagementDate = new Date(engagement.date)
  const [remaining, setRemaining] = useState(() => getRemaining(engagementDate))

  useEffect(() => {
    const interval = setInterval(() => setRemaining(getRemaining(engagementDate)), 1000)
    return () => clearInterval(interval)
  }, [engagement.date])

  const units = [
    { label: 'يوم', value: remaining.days },
    { label: 'ساعة', value: remaining.hours },
    { label: 'دقيقة', value: remaining.minutes },
    { label: 'ثانية', value: remaining.seconds },
  ]

  return (
    <section className="engagement-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">{engagement.tagText}</span>
        <h2 className="section-title">{engagement.title}</h2>
        <p className="section-subtitle">{engagement.subtitle}</p>
      </motion.div>

      {remaining.done ? (
        <motion.p
          className="engagement-done"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {engagement.doneText}
        </motion.p>
      ) : (
        <div className="engagement-grid">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              className="engagement-card"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <span className="engagement-value">{unit.value}</span>
              <span className="engagement-label">{unit.label}</span>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
