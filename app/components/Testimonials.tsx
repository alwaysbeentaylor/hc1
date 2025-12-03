'use client'

import { useReveal } from '@/hooks/useReveal'
import styles from './Testimonials.module.css'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Founder, Artisan Collective',
    content: 'Working with Hope Connects transformed our online presence completely. They understood our vision from day one and delivered something beyond our expectations. The attention to detail is remarkable—every interaction feels intentional.',
    rating: 5,
  },
  {
    name: 'Marcus Thompson',
    role: 'CEO, TechFlow Solutions',
    content: 'We needed a platform that could scale with our growth, and Hope Connects built exactly that. The technical execution is flawless, but what impressed me most was their ability to translate complex requirements into elegant solutions.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Creative Director, Luxe Brands',
    content: 'Finally, a team that gets it. They don\'t just build websites—they craft experiences. Our conversion rates increased by 40% after the launch, and we\'re still discovering thoughtful details they included.',
    rating: 5,
  },
  {
    name: 'James Park',
    role: 'Operations Lead, HealthFirst',
    content: 'The collaboration process was seamless. They asked the right questions, challenged our assumptions when needed, and delivered on time. Our patients love the new portal, and so do we.',
    rating: 5,
  },
]

export default function Testimonials() {
  const { ref, isRevealed } = useReveal()

  return (
    <section id="testimonials" className={`section section-dark ${styles.testimonials}`}>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.testimonialsHeader} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h2>What Our Clients Say</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-gold-light)', maxWidth: '700px', margin: '0 auto' }}>
            Real feedback from partners who've experienced the difference
          </p>
        </div>
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${styles.testimonialCard} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className={styles.testimonialRating}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className={styles.star}>★</span>
                ))}
              </div>
              <p className={styles.testimonialContent}>"{testimonial.content}"</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorName}>{testimonial.name}</div>
                <div className={styles.authorRole}>{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

