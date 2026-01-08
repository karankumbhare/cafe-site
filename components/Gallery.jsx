export default function Gallery() {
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

  return (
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
              className="break-inside-avoid overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all"
            >
              <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-auto" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
