'use client'

import { useState, useEffect } from 'react'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Regular Customer',
      text: 'The best coffee in town! The rustic atmosphere and friendly staff make it my favorite spot.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Coffee Enthusiast',
      text: 'Exceptional quality and attention to detail. Every visit is a delightful experience.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Local Writer',
      text: 'Perfect place to work and enjoy amazing coffee. The ambiance is unmatched!',
      rating: 5
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className="py-20 bg-[#F5DEB3]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">
            What Our Customers Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-500 ${
                  index === current ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                }`}
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-[#D2691E] fill-current" />
                  ))}
                </div>
                <p className="text-xl text-gray-700 italic mb-6 text-center">
                  "{testimonial.text}"
                </p>
                <div className="text-center">
                  <p className="font-bold text-[#3E2723] text-lg">{testimonial.name}</p>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-3 rounded-full transition-all ${
                  index === current ? 'w-8 bg-[#D2691E]' : 'w-3 bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
