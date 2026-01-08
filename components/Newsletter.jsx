'use client'

import { useState } from 'react'
import { subscribeToNewsletter } from '@/app/actions/form-actions'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    const formData = new FormData()
    formData.append('email', email)

    const result = await subscribeToNewsletter(formData)
    setStatus(result)
    setIsSubmitting(false)

    if (result.success) setEmail('')
  }

  return (
    <section className="py-20 bg-[#3E2723] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-[#FFE4B5] mb-8">
            Get the latest updates on new menu items, events, and special offers
          </p>

          {status && (
            <div className={`mb-6 p-4 rounded-lg ${
              status.success ? 'bg-green-500/20 border border-green-500 text-green-100'
                : 'bg-red-500/20 border border-red-500 text-red-100'
            }`}>
              {status.success ? status.message : status.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#D2691E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#8B4513] transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
