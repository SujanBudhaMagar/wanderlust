import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { destinations } from '../data/data';
import DestinationCard from '../components/DestinationCard';
import { DestinationCardSkeleton } from '../components/LoadingSkeleton';

const REGIONS = ['All', 'Europe', 'Asia', 'Africa', 'South America'];
const TYPES = ['All', 'Beach & Island', 'Cultural & Heritage', 'Beach & Wellness', 'Adventure & Heritage', 'Scenic & Coastal', 'Wildlife & Adventure', 'Beach & Luxury', 'Adventure & Nature', 'Beach & Wellness'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export default function DestinationsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [region, setRegion] = useState('All');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...destinations];
    if (query) list = list.filter(d =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase()) ||
      d.shortDesc.toLowerCase().includes(query.toLowerCase())
    );
    if (region !== 'All') list = list.filter(d => d.region === region);
    if (type !== 'All') list = list.filter(d => d.type === type);
    if (sort === 'price-asc') list.sort((a, b) => a.priceFrom - b.priceFrom);
    else if (sort === 'price-desc') list.sort((a, b) => b.priceFrom - a.priceFrom);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, region, type, sort]);

  const clearFilters = () => { setQuery(''); setRegion('All'); setType('All'); setSort('popular'); };
  const hasFilters = query || region !== 'All' || type !== 'All';

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="relative text-center text-white px-4">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-ocean-300 font-semibold text-sm uppercase tracking-wider mb-3"
          >
            Explore the Globe
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4"
          >
            Our <em className="font-accent not-italic text-sand-300">Destinations</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-xl mx-auto"
          >
            {destinations.length} extraordinary destinations waiting to be discovered
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search destinations, countries..."
                className="input-field pl-10"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input-field md:w-52 cursor-pointer"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-semibold text-sm transition-all ${showFilters ? 'bg-ocean-600 border-ocean-600 text-white' : 'border-gray-200 text-gray-600 hover:border-ocean-400'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-coral-500" />}
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 mt-4 border-t border-gray-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Region */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Region</p>
                  <div className="flex flex-wrap gap-2">
                    {REGIONS.map(r => (
                      <button
                        key={r}
                        onClick={() => setRegion(r)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${region === r ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-ocean-50 hover:text-ocean-700'}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Experience Type</p>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Beach & Island', 'Cultural & Heritage', 'Adventure & Heritage', 'Wildlife & Adventure', 'Beach & Luxury'].map(t => (
                      <button
                        key={t}
                        onClick={() => setType(t)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${type === t ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-ocean-50 hover:text-ocean-700'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {hasFilters && (
                <button onClick={clearFilters} className="mt-4 text-sm text-coral-500 font-semibold hover:text-coral-600 flex items-center gap-1">
                  <X className="w-3.5 h-3.5" /> Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">
            Showing <span className="font-semibold text-gray-900">{filtered.length}</span> destinations
            {hasFilters && <span className="text-ocean-600"> (filtered)</span>}
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => <DestinationCardSkeleton key={i} />)}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((dest, i) => <DestinationCard key={dest.id} dest={dest} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🌍</div>
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">No destinations found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
