'use client'

import { useState, useEffect } from 'react'
import { Coffee, Heart, Users, Leaf, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Clock, Star } from 'lucide-react'
import { submitContactForm, subscribeToNewsletter } from './actions/form-actions'

export default function CafeLandingPage() {
  // Hero slider state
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

  // Testimonial slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Regular Customer',
      text: 'The best coffee in town! The rustic atmosphere and friendly staff make it my favorite spot to start the day.',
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

  // Gallery images
  const galleryImages = [
    'https://images.unsplash.com/photo-1556742526-795a8eac090e',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
    'https://images.unsplash.com/photo-1603801440581-1d3d311cd245',
    'https://images.unsplash.com/photo-1721658109595-b9d253bbbf57',
    'https://images.unsplash.com/photo-1511920170033-f8396924c348',
    'https://images.unsplash.com/photo-1567880905822-56f8e06fe630',
    'https://images.unsplash.com/photo-1612192527395-06b72da6b35a',
    'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg',
    'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg'
  ]

  // Counter state
  const [counts, setCounts] = useState({ years: 0, cups: 0, customers: 0, awards: 0 })
  const [hasAnimated, setHasAnimated] = useState(false)

  // Auto-rotate hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  // Counter animation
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
      if (counterSection) {
        observer.unobserve(counterSection)
      }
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

  // Newsletter form state
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState(null)
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false)

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    setIsNewsletterSubmitting(true)
    setNewsletterStatus(null)

    const formData = new FormData()
    formData.append('email', newsletterEmail)

    const result = await subscribeToNewsletter(formData)
    setNewsletterStatus(result)
    setIsNewsletterSubmitting(false)

    if (result.success) {
      setNewsletterEmail('')
    }
  }

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [contactStatus, setContactStatus] = useState(null)
  const [isContactSubmitting, setIsContactSubmitting] = useState(false)

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsContactSubmitting(true)
    setContactStatus(null)

    const formData = new FormData()
    Object.keys(contactForm).forEach(key => {
      formData.append(key, contactForm[key])
    })

    const result = await submitContactForm(formData)
    setContactStatus(result)
    setIsContactSubmitting(false)

    if (result.success) {
      setContactForm({ name: '', email: '', phone: '', message: '' })
    }
  }

  // Smooth scroll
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
      <section id="home" className="relative h-screen mt-16">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
            </div>
          ))}
        </div>

        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-fade-in">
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

        {/* Slider controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full transition-all"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full transition-all"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>

        {/* Slider indicators */}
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

      {/* Features/Pods */}
      <section id="features" className="py-20 bg-[#F5DEB3]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Discover what makes The Rustic Cafe special
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Coffee,
                title: 'Artisan Coffee',
                description: 'Premium beans, expertly roasted and brewed to perfection'
              },
              {
                icon: Heart,
                title: 'Made with Love',
                description: 'Every drink crafted with passion and attention to detail'
              },
              {
                icon: Users,
                title: 'Community Hub',
                description: 'A welcoming space where connections are made'
              },
              {
                icon: Leaf,
                title: 'Sustainable',
                description: 'Committed to ethical sourcing and eco-friendly practices'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="bg-[#D2691E] w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#3E2723] mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section id="counter-section" className="py-20 bg-[#3E2723] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years in Business', value: counts.years, suffix: '+' },
              { label: 'Cups Served', value: counts.cups.toLocaleString(), suffix: '+' },
              { label: 'Happy Customers', value: counts.customers.toLocaleString(), suffix: '+' },
              { label: 'Awards Won', value: counts.awards, suffix: '' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[#D2691E] mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-lg text-[#FFE4B5] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery with Masonry */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">
              Gallery
            </h2>
            <p className="text-lg text-gray-700">
              A glimpse into our world of coffee and community
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="break-inside-avoid overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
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
                    index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                  }`}
                >
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-[#D2691E] fill-current" />
                    ))}
                  </div>
                  <p className="text-xl text-gray-700 italic mb-6 text-center leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="text-center">
                    <p className="font-bold text-[#3E2723] text-lg">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'w-8 bg-[#D2691E]' : 'w-3 bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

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

      {/* Newsletter Section */}
      <section className="py-20 bg-[#3E2723] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-[#FFE4B5] mb-8">
              Get the latest updates on new menu items, events, and special offers
            </p>

            {newsletterStatus && (
              <div
                className={`mb-6 p-4 rounded-lg ${
                  newsletterStatus.success
                    ? 'bg-green-500/20 border border-green-500 text-green-100'
                    : 'bg-red-500/20 border border-red-500 text-red-100'
                }`}
              >
                {newsletterStatus.success ? newsletterStatus.message : newsletterStatus.error}
              </div>
            )}

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                name="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
              />
              <button
                type="submit"
                disabled={isNewsletterSubmitting}
                className="bg-[#D2691E] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#8B4513] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isNewsletterSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2723] mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-700">
              We'd love to hear from you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-[#F5DEB3] p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-6">
                  Send Us a Message
                </h3>

                {contactStatus && (
                  <div
                    className={`mb-6 p-4 rounded-lg ${
                      contactStatus.success
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                  >
                    {contactStatus.success ? contactStatus.message : contactStatus.error}
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[#3E2723] font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#3E2723] font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#3E2723] font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#3E2723] font-medium mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      required
                      rows="4"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2691E]"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isContactSubmitting}
                    className="w-full bg-[#D2691E] text-white py-3 rounded-lg font-semibold hover:bg-[#8B4513] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isContactSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="bg-[#F5DEB3] p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-serif font-bold text-[#3E2723] mb-6">
                  Contact Information
                </h3>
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
                      <p className="text-gray-700">
                        Mon-Fri: 7:00 AM - 8:00 PM<br />
                        Sat-Sun: 8:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-lg overflow-hidden shadow-lg h-[300px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98784368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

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
