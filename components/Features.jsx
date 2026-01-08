import { Coffee, Heart, Users, Leaf } from 'lucide-react'

export default function Features() {
  const features = [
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
  ]

  return (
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
          {features.map((feature, index) => (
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
              <p className="text-gray-600 text-center">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
