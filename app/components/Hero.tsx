'use client'

import { useEffect, useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import styles from './Hero.module.css'

export default function Hero() {
  const { ref, isRevealed } = useReveal()
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset
        const parallax = scrolled * 0.5
        parallaxRef.current.style.transform = `translateY(${parallax}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroBackground} ref={parallaxRef}>
        <div className={styles.heroOverlay}></div>
      </div>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.heroContent} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h1 className={styles.heroTitle}>
            Crafting Digital Excellence
            <span className={styles.heroAccent}> That Speaks</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Transform your vision into a premium digital experience. 
            Where artistry meets innovation, and every detail matters.
          </p>
          <div className={styles.heroActions}>
            <a href="#contact" className="btn-gold">
              Start Your Journey
            </a>
            <a href="#services" className={styles.heroLink}>
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

