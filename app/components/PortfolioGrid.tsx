'use client'

import { useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import styles from './PortfolioGrid.module.css'

const portfolioItems = [
  {
    id: 1,
    title: 'Luxury Fashion Brand',
    category: 'E-Commerce',
    description: 'Premium online boutique with immersive shopping experience',
    image: '/api/placeholder/600/400',
  },
  {
    id: 2,
    title: 'Tech Startup Platform',
    category: 'Web Application',
    description: 'Scalable SaaS platform with modern architecture',
    image: '/api/placeholder/600/400',
  },
  {
    id: 3,
    title: 'Artisan Coffee Roastery',
    category: 'Brand & Web',
    description: 'Complete brand identity and e-commerce solution',
    image: '/api/placeholder/600/400',
  },
  {
    id: 4,
    title: 'Financial Services Portal',
    category: 'Web Application',
    description: 'Secure client portal with advanced analytics',
    image: '/api/placeholder/600/400',
  },
  {
    id: 5,
    title: 'Creative Agency Website',
    category: 'Portfolio',
    description: 'Bold, interactive showcase of creative work',
    image: '/api/placeholder/600/400',
  },
  {
    id: 6,
    title: 'Healthcare Platform',
    category: 'Web Application',
    description: 'Patient management system with telemedicine integration',
    image: '/api/placeholder/600/400',
  },
]

export default function PortfolioGrid() {
  const { ref, isRevealed } = useReveal()

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`${styles.portfolioHeader} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h2>Our Portfolio</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            A selection of projects that showcase our commitment to excellence
          </p>
        </div>
        <div className={`grid grid-3 ${styles.portfolioGrid}`}>
          {portfolioItems.map((item, index) => (
            <PortfolioItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PortfolioItem({ item, index }: { item: typeof portfolioItems[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const { ref, isRevealed } = useReveal({ rootMargin: '0px 0px -100px 0px' })

  return (
    <div
      ref={ref}
      className={`${styles.portfolioItem} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.portfolioImage}>
        <div className={styles.placeholderImage}></div>
        <div className={`${styles.portfolioOverlay} ${isHovered ? styles.overlayVisible : ''}`}>
          <div className={styles.overlayContent}>
            <span className={styles.portfolioCategory}>{item.category}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

