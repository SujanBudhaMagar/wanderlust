import { Link } from 'react-router-dom';
import { Clock, Users, Star, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PackageCard({ pkg, index = 0 }) {
  const discount = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-coral-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {discount}% OFF
          </div>
        )}

        {pkg.popular && (
          <div className="absolute top-3 right-3 bg-jungle-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Popular
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-white/70 text-xs mb-1">{pkg.destination}</p>
          <h3 className="font-display text-white text-lg font-bold">{pkg.title}</h3>
        </div>
      </div>

      <div className="p-4">
        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-ocean-500" />
            {pkg.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-ocean-500" />
            {pkg.groupSize}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(pkg.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({pkg.reviews} reviews)</span>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{pkg.shortDesc}</p>

        {/* Highlights */}
        <ul className="mb-4 space-y-1">
          {pkg.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-ocean-400 mt-1.5 shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">${pkg.price.toLocaleString()}</span>
              <span className="text-sm text-gray-400 line-through">${pkg.originalPrice.toLocaleString()}</span>
            </div>
            <span className="text-xs text-gray-400">per person</span>
          </div>
          <Link
            to={`/packages/${pkg.slug}`}
            className="flex items-center gap-1.5 text-sm font-semibold text-ocean-600 hover:text-ocean-800 hover:gap-2.5 transition-all duration-200"
          >
            View Details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
