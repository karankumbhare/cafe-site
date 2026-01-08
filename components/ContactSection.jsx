'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { submitContactForm } from '@/app/actions/form-actions'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    const formData = new FormData()
    Object.keys(form).forEach(key => formData.append(key, form[key]))

    const result = await submitContactForm(formData)
    setStatus(result)
    setIsSubmitting(false)

    if (result.success) setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-700">We'd love to hear from you</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-[#F5DEB3] p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-6">Send Us a Message</h3>

            {status && (
              <div className={`mb-6 p-4 rounded-lg ${
                status.success ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}>
                {status.success ? status.message : status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[#3E2723] font-medium mb-2">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#D2691E]"
                />
              </div>
              <div>
                <label className="block text-[#3E2723] font-medium mb-2">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#D2691E]"
                />
              </div>
              <div>
                <label className="block text-[#3E2723] font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#D2691E]"
                />
              </div>
              <div>
                <label className="block text-[#3E2723] font-medium mb-2">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-[#D2691E]"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#D2691E] text-white py-3 rounded-lg font-semibold hover:bg-[#8B4513] transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-[#F5DEB3] p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-[#D2691E] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3E2723]">Address</p>
                    <p className="text-gray-700">123 Main Street, Downtown<br />Coffee City, CC 12345</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-[#D2691E] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3E2723]">Phone</p>
                    <p className="text-gray-700">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-[#D2691E] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3E2723]">Email</p>
                    <p className="text-gray-700">hello@therusticcafe.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-[#D2691E] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#3E2723]">Hours</p>
                    <p className="text-gray-700">Mon-Fri: 7:00 AM - 8:00 PM<br />Sat-Sun: 8:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-lg h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
