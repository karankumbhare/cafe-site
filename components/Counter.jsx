'use client'

import { useState, useEffect } from 'react'

export default function Counter() {
  const [counts, setCounts] = useState({ years: 0, cups: 0, customers: 0, awards: 0 })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          animateCounters()
        }
      },
      { threshold: 0.5 }
    )

    const counterSection = document.getElementById('counter-section')
    if (counterSection) {
      observer.observe(counterSection)
    }

    return () => {
      if (counterSection) observer.unobserve(counterSection)
    }
  }, [hasAnimated])

  const animateCounters = () => {
    const targets = { years: 15, cups: 50000, customers: 10000, awards: 12 }
    const duration = 2000
    const steps = 50
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      setCounts({
        years: Math.floor((targets.years * step) / steps),
        cups: Math.floor((targets.cups * step) / steps),
        customers: Math.floor((targets.customers * step) / steps),
        awards: Math.floor((targets.awards * step) / steps)
      })

      if (step >= steps) {
        clearInterval(timer)
        setCounts(targets)
      }
    }, interval)
  }

  const stats = [
    { label: 'Years in Business', value: counts.years, suffix: '+' },
    { label: 'Cups Served', value: counts.cups.toLocaleString(), suffix: '+' },
    { label: 'Happy Customers', value: counts.customers.toLocaleString(), suffix: '+' },
    { label: 'Awards Won', value: counts.awards, suffix: '' }
  ]

  return (
    <section id="counter-section" className="py-20 bg-[#3E2723] text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#D2691E] mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-lg text-[#FFE4B5] font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
