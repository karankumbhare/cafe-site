'use client'

import { Coffee } from 'lucide-react'
import HeroSlider from '@/components/HeroSlider'
import Features from '@/components/Features'
import Counter from '@/components/Counter'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Newsletter from '@/components/Newsletter'
import ContactSection from '@/components/ContactSection'

export default function CafeLandingPage() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#3E2723]/95 backdrop-blur-sm z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-[#D2691E]" />
              <span className="text-2xl font-serif font-bold text-[#FFE4B5]">The Rustic Cafe</span>
            </div>
            <div className="hidden md:flex space-x-6">
              {['home', 'about', 'features', 'gallery', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-[#FFE4B5] hover:text-[#D2691E] transition-colors capitalize font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Slider */}
      <HeroSlider scrollToSection={scrollToSection} />

      {/* About Section with Image */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                For over 15 years, The Rustic Cafe has been serving exceptional coffee and creating memorable experiences in our community. What started as a small neighborhood coffee shop has grown into a beloved gathering place where friends meet, ideas flow, and every cup is crafted with care.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We source the finest beans from sustainable farms around the world, roast them to perfection, and serve them in an atmosphere that feels like home. Our commitment to quality, community, and craftsmanship is in everything we do.
              </p>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-[#8A9A5B] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#6B7A3C] transition-all"
              >
                Learn More
              </button>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg"
                alt="Our Cafe"
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <Features />

      {/* Counter */}
      <Counter />

      {/* Gallery */}
      <Gallery />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-[#8A9A5B] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Ready for Your Perfect Cup?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Visit us today and experience the difference that passion and craftsmanship make
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-white text-[#8A9A5B] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#FFE4B5] transition-all transform hover:scale-105 shadow-lg"
          >
            Find Us Now
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-[#3E2723] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Coffee className="h-8 w-8 text-[#D2691E]" />
                <span className="text-2xl font-serif font-bold text-[#FFE4B5]">The Rustic Cafe</span>
              </div>
              <p className="text-[#FFE4B5]">
                Crafting exceptional coffee experiences since 2010.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-serif font-bold text-[#FFE4B5] mb-4">Quick Links</h4>
              <div className="space-y-2">
                {['home', 'about', 'features', 'gallery', 'testimonials', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block text-[#FFE4B5] hover:text-[#D2691E] transition-colors capitalize"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-serif font-bold text-[#FFE4B5] mb-4">Follow Us</h4>
              <p className="text-[#FFE4B5] mb-4">Stay connected on social media</p>
              <div className="flex space-x-4">
                {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-[#FFE4B5] hover:text-[#D2691E] transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-[#FFE4B5]/20 pt-8 text-center text-[#FFE4B5]">
            <p>&copy; 2025 The Rustic Cafe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
