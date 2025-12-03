'use client'

import { useReveal } from '@/hooks/useReveal'
import styles from './ServiceCards.module.css'

const services = [
  {
    title: 'Web Development',
    description: 'Custom-built websites that combine stunning aesthetics with flawless functionality. Every line of code crafted with precision.',
    icon: '⚡',
  },
  {
    title: 'Brand Identity',
    description: 'Elevate your brand with cohesive visual identity systems that resonate with your audience and reflect your values.',
    icon: '✨',
  },
  {
    title: 'Digital Strategy',
    description: 'Data-driven strategies that align with your business goals. We turn insights into actionable growth plans.',
    icon: '🎯',
  },
  {
    title: 'E-Commerce Solutions',
    description: 'Seamless online shopping experiences that convert visitors into loyal customers. Built for scale and performance.',
    icon: '🛍️',
  },
]

export default function ServiceCards() {
  const { ref, isRevealed } = useReveal()

  return (
    <section id="services" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`${styles.servicesHeader} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h2>Our Services</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Comprehensive solutions tailored to elevate your digital presence
          </p>
        </div>
        <div className={`grid grid-2 ${styles.servicesGrid}`}>
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isRevealed } = useReveal({ rootMargin: '0px 0px -100px 0px' })

  return (
    <div
      ref={ref}
      className={`${styles.serviceCard} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.serviceIcon}>{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </div>
  )
}

