'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HeroSlider({ scrollToSection }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1722654585792-fbe7b2e1f5fd',
      title: 'Welcome to The Rustic Cafe',
      subtitle: 'Where every cup tells a story'
    },
    {
      url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814',
      title: 'Artisan Coffee Experience',
      subtitle: 'Handcrafted with passion and precision'
    },
    {
      url: 'https://images.unsplash.com/photo-1648462908676-8305f0eff8e0',
      title: 'Your Community Space',
      subtitle: 'A place to connect, work, and relax'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative h-screen mt-16">
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={image.url} alt={image.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}
      </div>

      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
            {heroImages[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-[#FFE4B5] mb-8">
            {heroImages[currentSlide].subtitle}
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-[#D2691E] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#8B4513] transition-all transform hover:scale-105 shadow-lg"
          >
            Visit Us Today
          </button>
        </div>
      </div>

      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide ? 'w-8 bg-[#D2691E]' : 'w-3 bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
