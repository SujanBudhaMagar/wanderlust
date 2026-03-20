import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Star, MapPin, Clock, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { destinations, packages } from '../data/data';
import { useWishlist } from '../context/WishlistContext';
import PackageCard from '../components/PackageCard';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [lightbox, setLightbox] = useState(null);

  const dest = destinations.find(d => d.slug === slug);
  if (!dest) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold mb-4">Destination Not Found</h2>
        <Link to="/destinations" className="btn-primary">Back to Destinations</Link>
      </div>
    </div>
  );

  const wished = isWishlisted(dest.id);
  const relatedPkgs = packages.filter(p => p.destinationId === dest.id);
  const allPkgs = relatedPkgs.length ? relatedPkgs : packages.slice(0, 2);

  const prevImg = () => setLightbox(l => (l - 1 + dest.gallery.length) % dest.gallery.length);
  const nextImg = () => setLightbox(l => (l + 1) % dest.gallery.length);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-20 left-6 flex items-center gap-2 text-white bg-black/30 backdrop-blur-sm hover:bg-black/50 px-4 py-2 rounded-full text-sm font-medium transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(dest.id)}
          className={`absolute top-20 right-6 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${wished ? 'bg-coral-500 text-white' : 'bg-black/30 text-white hover:bg-black/50'}`}
        >
          <Heart className={`w-5 h-5 ${wished ? 'fill-current' : ''}`} />
        </button>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{dest.country} · {dest.region}</span>
              <span className="ml-2 bg-white/20 backdrop-blur-sm px-3 py-0.5 rounded-full text-xs">{dest.type}</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-3">{dest.name}</h1>
            <div className="flex flex-wrap items-center gap-5 text-white">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-lg">{dest.rating}</span>
                <span className="text-white/60 text-sm">({dest.reviews.toLocaleString()} reviews)</span>
              </div>
              <div className="text-white/80 text-sm">From <span className="text-white font-bold text-xl">${dest.priceFrom.toLocaleString()}</span> / person</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">About {dest.name}</h2>
              <p className="text-gray-600 leading-relaxed text-[15px]">{dest.description}</p>
            </motion.section>

            {/* Key Attractions */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Key Attractions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dest.attractions.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 bg-ocean-50 rounded-xl px-4 py-3">
                    <div className="w-2 h-2 rounded-full bg-ocean-500 shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{a}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Gallery */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Photo Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {dest.gallery.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setLightbox(i)}
                    className={`overflow-hidden rounded-xl cursor-pointer group ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                    style={{ height: i === 0 ? '280px' : '132px' }}
                  >
                    <img
                      src={img}
                      alt={`${dest.name} ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Best Time */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Best Time to Visit</h2>
              <div className="bg-gradient-to-r from-ocean-50 to-jungle-50 rounded-2xl p-5 flex gap-4">
                <Calendar className="w-6 h-6 text-ocean-600 shrink-0 mt-0.5" />
                <p className="text-gray-600 leading-relaxed text-sm">{dest.bestTime}</p>
              </div>
            </motion.section>

            {/* Map Placeholder */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Location</h2>
              <div className="bg-gray-100 rounded-2xl overflow-hidden h-64 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-30"
                  style={{ backgroundImage: `url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=50)` }} />
                <div className="relative text-center">
                  <MapPin className="w-10 h-10 text-ocean-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-700">{dest.name}</p>
                  <p className="text-sm text-gray-500">{dest.country}</p>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Facts */}
            <div className="bg-white rounded-2xl p-6 shadow-card sticky top-24">
              <h3 className="font-display text-xl font-bold text-gray-900 mb-5">Quick Facts</h3>
              <div className="space-y-4">
                {[
                  { icon: Star, label: 'Rating', value: `${dest.rating} / 5 (${dest.reviews.toLocaleString()})` },
                  { icon: MapPin, label: 'Location', value: `${dest.country}, ${dest.region}` },
                  { icon: Clock, label: 'Type', value: dest.type },
                  { icon: Calendar, label: 'Popularity', value: dest.popularity.charAt(0).toUpperCase() + dest.popularity.slice(1) },
                ].map(({ icon: Icon, label, value }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-ocean-50 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-ocean-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">{label}</p>
                      <p className="text-sm font-semibold text-gray-800">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-gray-100">
                <div className="text-center mb-4">
                  <span className="text-gray-400 text-sm">Packages from</span>
                  <div className="font-display text-3xl font-bold text-ocean-700">${dest.priceFrom.toLocaleString()}</div>
                  <span className="text-gray-400 text-xs">per person</span>
                </div>
                <Link to="/packages" className="btn-primary w-full justify-center">
                  View Packages
                </Link>
                <Link to="/contact" className="mt-3 block text-center text-ocean-600 font-semibold text-sm hover:text-ocean-800">
                  Custom Itinerary →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Packages */}
        <div className="mt-16">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-8">Packages to {dest.name.split(',')[0]}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPkgs.slice(0, 3).map((pkg, i) => <PackageCard key={pkg.id} pkg={pkg} index={i} />)}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 text-white">
            <X className="w-8 h-8" />
          </button>
          <button onClick={e => { e.stopPropagation(); prevImg(); }} className="absolute left-4 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <img
            src={dest.gallery[lightbox]}
            alt=""
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl"
            onClick={e => e.stopPropagation()}
          />
          <button onClick={e => { e.stopPropagation(); nextImg(); }} className="absolute right-4 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full">
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="absolute bottom-5 text-white/50 text-sm">
            {lightbox + 1} / {dest.gallery.length}
          </div>
        </div>
      )}
    </div>
  );
}
