import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, Headphones, Globe, ChevronDown, Star, Users, MapPin, TrendingUp } from 'lucide-react';
import { destinations, packages, testimonials } from '../data/data';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import TestimonialCard from '../components/TestimonialCard';
import { DestinationCardSkeleton } from '../components/LoadingSkeleton';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600&q=80',
];

const WHY_US = [
  { icon: Shield, title: 'Fully Insured', desc: 'Every trip is backed by comprehensive travel insurance and 24/7 emergency support worldwide.' },
  { icon: Award, title: 'Award-Winning', desc: 'Recognized as Best Travel Agency by Travel + Leisure for 5 consecutive years.' },
  { icon: Headphones, title: '24/7 Support', desc: 'Our expert travel consultants are available around the clock, wherever you are in the world.' },
  { icon: Globe, title: '120+ Countries', desc: 'We operate in over 120 countries with trusted local partners who deliver authentic experiences.' },
];

const STATS = [
  { icon: Users, value: '50,000+', label: 'Happy Travelers' },
  { icon: MapPin, value: '120+', label: 'Destinations' },
  { icon: Star, value: '4.9/5', label: 'Average Rating' },
  { icon: TrendingUp, value: '15 Years', label: 'Of Excellence' },
];

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setHeroIdx(i => (i + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredDests = destinations.filter(d => d.featured).slice(0, 4);
  const popularPkgs = packages.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{ backgroundImage: `url(${img})`, opacity: heroIdx === i ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

        {/* Dot indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`rounded-full transition-all duration-300 ${i === heroIdx ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/50'}`}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20"
          >
            <span className="w-2 h-2 bg-jungle-400 rounded-full animate-pulse" />
            Trusted by 50,000+ adventurers worldwide
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05]"
          >
            Life is Short,<br />
            <em className="font-accent not-italic text-sand-300">Explore More</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Handcrafted journeys to the world's most extraordinary places. Where every detail is perfected, every moment is unforgettable.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-8"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="flex-1 px-5 py-4 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 outline-none focus:bg-white/25 focus:border-white/50 transition-all text-sm"
            />
            <Link
              to={`/destinations${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`}
              className="btn-primary px-8 py-4 text-base"
            >
              Explore Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 text-white/60 text-sm"
          >
            {['Santorini', 'Kyoto', 'Bali', 'Maldives', 'Machu Picchu'].map(dest => (
              <Link key={dest} to={`/destinations?q=${dest}`} className="hover:text-white transition-colors">
                → {dest}
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* STATS */}
      <section className="bg-ocean-700 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center text-white">
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display text-2xl md:text-3xl font-bold">{value}</div>
                <div className="text-white/70 text-sm">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">Discover the World</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900">Featured <em className="font-accent not-italic text-ocean-600">Destinations</em></h2>
            <p className="text-gray-500 mt-3 max-w-xl">From sun-drenched Mediterranean coasts to mystical Asian temples – our curated selection of the world's most remarkable places.</p>
          </div>
          <Link to="/destinations" className="flex items-center gap-2 text-ocean-600 font-semibold hover:gap-3 transition-all shrink-0">
            View All Destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array(4).fill(0).map((_, i) => <DestinationCardSkeleton key={i} />)
            : featuredDests.map((dest, i) => <DestinationCard key={dest.id} dest={dest} index={i} />)
          }
        </div>
      </section>

      {/* POPULAR PACKAGES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">Curated Journeys</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900">Popular <em className="font-accent not-italic text-ocean-600">Packages</em></h2>
              <p className="text-gray-500 mt-3 max-w-xl">Thoughtfully designed itineraries that balance adventure, culture, and relaxation – all handled by our expert team.</p>
            </div>
            <Link to="/packages" className="flex items-center gap-2 text-ocean-600 font-semibold hover:gap-3 transition-all shrink-0">
              All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPkgs.map((pkg, i) => <PackageCard key={pkg.id} pkg={pkg} index={i} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">Why Wanderlust</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-3">The Wanderlust <em className="font-accent not-italic text-ocean-600">Difference</em></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">We're not just a booking platform. We're your dedicated travel partners, committed to turning every journey into a masterpiece.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_US.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-ocean-50 group-hover:bg-ocean-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                <Icon className="w-7 h-7 text-ocean-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gradient-to-br from-ocean-900 to-jungle-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=20)', backgroundSize: 'cover' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-ocean-300 font-semibold text-sm uppercase tracking-wider mb-2">Real Stories</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">What Our <em className="font-accent not-italic text-sand-300">Travelers Say</em></h2>
            <p className="text-white/60 max-w-xl mx-auto">Every journey creates a unique story. Here are some from the hearts of our global wanderers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => <TestimonialCard key={t.id} testimonial={t} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80)' }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-sand-300 font-semibold text-sm uppercase tracking-wider mb-3">Start Your Journey</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-5">
              Ready to See the World?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Talk to one of our expert travel consultants. We'll craft your perfect itinerary — completely personalized, no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/packages" className="btn-white text-base px-8 py-4">
                Browse Packages
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-outline text-base px-8 py-4">
                Contact an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
