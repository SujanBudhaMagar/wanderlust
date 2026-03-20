import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { packages } from '../data/data';
import PackageCard from '../components/PackageCard';
import { PackageCardSkeleton } from '../components/LoadingSkeleton';

const TYPES = ['All', 'Cultural & Scenic', 'Cultural & Adventure', 'Wellness & Cultural', 'Luxury & Romance', 'Adventure & Heritage', 'Wildlife & Adventure'];
const DURATION_OPTS = [
  { label: 'Any Duration', min: 0, max: 999 },
  { label: 'Under 7 days', min: 0, max: 7 },
  { label: '7–10 days', min: 7, max: 10 },
  { label: '10–14 days', min: 10, max: 14 },
  { label: '14+ days', min: 14, max: 999 },
];
const PRICE_OPTS = [
  { label: 'Any Price', min: 0, max: 99999 },
  { label: 'Under $2,000', min: 0, max: 2000 },
  { label: '$2,000–$3,000', min: 2000, max: 3000 },
  { label: '$3,000–$4,000', min: 3000, max: 4000 },
  { label: '$4,000+', min: 4000, max: 99999 },
];

export default function PackagesPage() {
  const [type, setType] = useState('All');
  const [duration, setDuration] = useState(0);
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...packages];
    if (type !== 'All') list = list.filter(p => p.type === type);
    const dur = DURATION_OPTS[duration];
    list = list.filter(p => p.days >= dur.min && p.days <= dur.max);
    const pri = PRICE_OPTS[price];
    list = list.filter(p => p.price >= pri.min && p.price <= pri.max);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'duration') list.sort((a, b) => a.days - b.days);
    return list;
  }, [type, duration, price, sort]);

  const hasFilters = type !== 'All' || duration !== 0 || price !== 0;
  const clearFilters = () => { setType('All'); setDuration(0); setPrice(0); setSort('default'); };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="relative text-center text-white px-4">
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-ocean-300 font-semibold text-sm uppercase tracking-wider mb-3">
            Handcrafted Journeys
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-bold mb-4">
            Tour <em className="font-accent not-italic text-sand-300">Packages</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto">
            {packages.length} expertly crafted itineraries — every detail handled so you can focus on the experience
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Bar */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <select value={sort} onChange={e => setSort(e.target.value)} className="input-field sm:w-52 cursor-pointer">
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="duration">Shortest Duration</option>
            </select>
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-semibold text-sm transition-all ${showFilters ? 'bg-ocean-600 border-ocean-600 text-white' : 'border-gray-200 text-gray-600 hover:border-ocean-400'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-coral-500" />}
            </button>
            {hasFilters && (
              <button onClick={clearFilters} className="text-sm text-coral-500 font-semibold flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Clear filters
              </button>
            )}
            <span className="ml-auto text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{filtered.length}</span> packages
            </span>
          </div>

          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 mt-4 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Type */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Experience Type</p>
                  <div className="flex flex-wrap gap-2">
                    {TYPES.map(t => (
                      <button key={t} onClick={() => setType(t)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${type === t ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-ocean-50'}`}
                      >{t}</button>
                    ))}
                  </div>
                </div>
                {/* Duration */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Duration</p>
                  <div className="space-y-2">
                    {DURATION_OPTS.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2.5 cursor-pointer group">
                        <input type="radio" name="duration" checked={duration === i} onChange={() => setDuration(i)} className="accent-ocean-600" />
                        <span className={`text-sm ${duration === i ? 'text-ocean-700 font-semibold' : 'text-gray-600 group-hover:text-gray-900'}`}>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {/* Price */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Price Range</p>
                  <div className="space-y-2">
                    {PRICE_OPTS.map((opt, i) => (
                      <label key={i} className="flex items-center gap-2.5 cursor-pointer group">
                        <input type="radio" name="price" checked={price === i} onChange={() => setPrice(i)} className="accent-ocean-600" />
                        <span className={`text-sm ${price === i ? 'text-ocean-700 font-semibold' : 'text-gray-600 group-hover:text-gray-900'}`}>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => <PackageCardSkeleton key={i} />)}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pkg, i) => <PackageCard key={pkg.id} pkg={pkg} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🗺️</div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">No packages match your filters</h3>
            <p className="text-gray-500 mb-6">Try broadening your search criteria</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
