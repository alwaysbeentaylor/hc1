'use client'

import { useReveal } from '@/hooks/useReveal'
import styles from './USP.module.css'

const usps = [
  {
    title: 'Bespoke Craftsmanship',
    description: 'Every project is unique. We don\'t use templates—we create custom solutions tailored to your specific needs and vision.',
  },
  {
    title: 'Attention to Detail',
    description: 'The difference between good and exceptional lies in the details. We obsess over every pixel, every interaction, every line of code.',
  },
  {
    title: 'Long-term Partnership',
    description: 'We\'re not just here for the launch. We build lasting relationships, providing ongoing support and evolution of your digital presence.',
  },
]

export default function USP() {
  const { ref, isRevealed } = useReveal()

  return (
    <section id="usp" className={`section section-dark ${styles.usp}`}>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.uspHeader} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h2>Why Choose Us</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-gold-light)', maxWidth: '700px', margin: '0 auto' }}>
            What sets us apart in a crowded digital landscape
          </p>
        </div>
        <div className={styles.uspGrid}>
          {usps.map((usp, index) => (
            <div
              key={index}
              className={`${styles.uspItem} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className={styles.uspNumber}>{String(index + 1).padStart(2, '0')}</div>
              <h3>{usp.title}</h3>
              <p>{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

