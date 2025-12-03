'use client'

import { useState, FormEvent } from 'react'
import { useReveal } from '@/hooks/useReveal'
import styles from './ContactForm.module.css'

type FormData = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const { ref, isRevealed } = useReveal()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name')
      return false
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMessage('Please enter a valid email address')
      return false
    }
    if (!formData.service) {
      setErrorMessage('Please select a service')
      return false
    }
    if (!formData.message.trim()) {
      setErrorMessage('Please enter your message')
      return false
    }
    return true
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage('')

    if (!validateForm()) {
      return
    }

    setStatus('loading')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setStatus('success')
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
      })

      setTimeout(() => {
        setStatus('idle')
      }, 5000)
    } catch (error) {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again or contact us directly.')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`${styles.contactHeader} ${isRevealed ? 'fade-in revealed' : 'fade-in'}`}
        >
          <h2>Let's Start a Conversation</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Tell us about your project, and we'll craft a solution that exceeds expectations
          </p>
        </div>
        <div className={styles.contactContent}>
          <form onSubmit={handleSubmit} className={styles.contactForm}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                disabled={status === 'loading'}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="service">Service Interest *</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                disabled={status === 'loading'}
              >
                <option value="">Select a service</option>
                <option value="web-development">Web Development</option>
                <option value="brand-identity">Brand Identity</option>
                <option value="digital-strategy">Digital Strategy</option>
                <option value="e-commerce">E-Commerce Solutions</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                required
                disabled={status === 'loading'}
              ></textarea>
            </div>
            {errorMessage && (
              <div className={styles.errorMessage}>{errorMessage}</div>
            )}
            {status === 'success' && (
              <div className={styles.successMessage}>
                Thank you! We've received your message and will get back to you soon.
              </div>
            )}
            <button
              type="submit"
              className="btn-gold"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                <>
                  <span className="spinner"></span>
                  <span style={{ marginLeft: '0.5rem' }}>Sending...</span>
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

