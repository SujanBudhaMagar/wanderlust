import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';

export default function DestinationCard({ dest, index = 0 }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(dest.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(dest.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
            wished ? 'bg-coral-500 text-white' : 'bg-white/20 text-white hover:bg-white/40'
          }`}
        >
          <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
        </button>

        {/* Type tag */}
        <span className="absolute top-3 left-3 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
          {dest.type}
        </span>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-1 text-white/80 text-xs mb-1">
            <MapPin className="w-3 h-3" />
            <span>{dest.country}</span>
          </div>
          <h3 className="font-display text-white text-xl font-bold leading-tight">{dest.name}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-gray-800">{dest.rating}</span>
            <span className="text-xs text-gray-400">({dest.reviews.toLocaleString()} reviews)</span>
          </div>
          <span className="text-xs font-medium text-ocean-600 bg-ocean-50 px-2.5 py-1 rounded-full capitalize">
            {dest.popularity}
          </span>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{dest.shortDesc}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">From</span>
            <div className="font-bold text-gray-900 text-lg">${dest.priceFrom.toLocaleString()}</div>
          </div>
          <Link
            to={`/destinations/${dest.slug}`}
            className="flex items-center gap-1.5 text-ocean-600 font-semibold text-sm hover:gap-3 transition-all duration-200"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
