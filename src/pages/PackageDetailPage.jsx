import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Users, Star, CheckCircle, XCircle, ChevronDown, ChevronUp, MapPin, Tag } from 'lucide-react';
import { packages } from '../data/data';
import BookingForm from '../components/BookingForm';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [openDay, setOpenDay] = useState(0);
  const [showBooking, setShowBooking] = useState(false);

  const pkg = packages.find(p => p.slug === slug);
  if (!pkg) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold mb-4">Package Not Found</h2>
        <Link to="/packages" className="btn-primary">Back to Packages</Link>
      </div>
    </div>
  );

  const discount = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100);
  const total = pkg.priceBreakdown.reduce((sum, i) => sum + i.cost, 0);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/75" />
        <button onClick={() => navigate(-1)} className="absolute top-20 left-6 flex items-center gap-2 text-white bg-black/30 backdrop-blur-sm hover:bg-black/50 px-4 py-2 rounded-full text-sm font-medium transition-all">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{pkg.destination}</span>
              <span className="bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-xs ml-2">{pkg.type}</span>
              {pkg.popular && <span className="bg-jungle-500/80 px-2.5 py-0.5 rounded-full text-xs">Popular</span>}
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">{pkg.title}</h1>
            <div className="flex flex-wrap gap-5 text-white text-sm">
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-ocean-300" />{pkg.duration}</span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-ocean-300" />{pkg.groupSize}</span>
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{pkg.rating} ({pkg.reviews} reviews)</span>
              <span className="flex items-center gap-1.5 bg-ocean-500/30 px-3 py-0.5 rounded-full capitalize">
                {pkg.difficulty} Difficulty
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed text-[15px] mb-5">{pkg.shortDesc}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {pkg.highlights.map((h, i) => (
                  <div key={i} className="bg-ocean-50 rounded-xl p-3 text-center">
                    <div className="w-2 h-2 rounded-full bg-ocean-500 mx-auto mb-2" />
                    <p className="text-xs text-gray-700 font-medium">{h}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Itinerary */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Day-by-Day Itinerary</h2>
              <div className="space-y-3">
                {pkg.itinerary.map((day, i) => (
                  <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setOpenDay(openDay === i ? -1 : i)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-10 h-10 rounded-xl bg-ocean-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                          {day.day}
                        </span>
                        <div className="text-left">
                          <p className="text-xs text-gray-400 font-medium">Day {day.day}</p>
                          <p className="font-semibold text-gray-900">{day.title}</p>
                        </div>
                      </div>
                      {openDay === i ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                    </button>
                    {openDay === i && (
                      <div className="px-4 pb-4 ml-14">
                        <p className="text-gray-600 text-sm leading-relaxed">{day.description}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Included / Excluded */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">What's Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-jungle-700 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" /> Included
                  </h3>
                  <ul className="space-y-2">
                    {pkg.included.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-jungle-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-coral-600 mb-3 flex items-center gap-2">
                    <XCircle className="w-5 h-5" /> Not Included
                  </h3>
                  <ul className="space-y-2">
                    {pkg.excluded.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-500">
                        <XCircle className="w-4 h-4 text-coral-400 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Price Breakdown */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Price Breakdown</h2>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                {pkg.priceBreakdown.map((item, i) => (
                  <div key={i} className={`flex items-center justify-between px-5 py-3.5 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <span className="text-sm text-gray-700">{item.item}</span>
                    <span className="font-semibold text-gray-900">${item.cost.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between px-5 py-4 bg-ocean-600 text-white">
                  <span className="font-bold">Total per person</span>
                  <span className="font-display text-xl font-bold">${total.toLocaleString()}</span>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
              {/* Price */}
              <div className="text-center pb-5 border-b border-gray-100 mb-5">
                {discount > 0 && (
                  <div className="inline-flex items-center gap-1.5 bg-coral-50 text-coral-600 text-xs font-bold px-3 py-1 rounded-full mb-2">
                    <Tag className="w-3 h-3" />SAVE {discount}%
                  </div>
                )}
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="font-display text-4xl font-bold text-gray-900">${pkg.price.toLocaleString()}</span>
                  {discount > 0 && <span className="text-gray-400 line-through text-lg">${pkg.originalPrice.toLocaleString()}</span>}
                </div>
                <p className="text-gray-400 text-sm">per person · all taxes included</p>
              </div>

              {/* Quick Info */}
              <div className="space-y-3 mb-6">
                {[
                  { icon: Clock, label: 'Duration', value: pkg.duration },
                  { icon: Users, label: 'Group Size', value: pkg.groupSize },
                  { icon: Star, label: 'Difficulty', value: pkg.difficulty },
                ].map(({ icon: Icon, label, value }, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-500"><Icon className="w-4 h-4 text-ocean-500" />{label}</span>
                    <span className="font-semibold text-gray-800">{value}</span>
                  </div>
                ))}
              </div>

              {/* Book Button */}
              <button onClick={() => setShowBooking(v => !v)} className="btn-primary w-full justify-center text-base py-3.5">
                {showBooking ? 'Hide Booking Form' : 'Book This Package'}
              </button>
              <p className="text-center text-xs text-gray-400 mt-2">Free cancellation up to 30 days before departure</p>
            </div>

            {/* Booking Form */}
            {showBooking && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-card p-6"
              >
                <h3 className="font-display text-lg font-bold text-gray-900 mb-5">Book Your Trip</h3>
                <BookingForm packageTitle={pkg.title} />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
