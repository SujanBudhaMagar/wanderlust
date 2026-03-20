import { motion } from 'framer-motion';
import { Shield, Award, Headphones, Globe, Heart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { teamMembers } from '../data/data';

const VALUES = [
  { icon: Heart, title: 'Passion', desc: 'We live and breathe travel. Every itinerary is crafted with the same excitement we feel ourselves exploring the world.' },
  { icon: Shield, title: 'Trust', desc: 'Complete transparency on pricing, itineraries, and what to expect. No hidden fees, no surprises — ever.' },
  { icon: Leaf, title: 'Sustainability', desc: 'We partner with eco-conscious operators and offset carbon on every trip. Travel that gives back to the planet.' },
  { icon: Globe, title: 'Authenticity', desc: 'Beyond tourist trails. We connect you with real local communities, cultures, and experiences that change perspectives.' },
];

const TIMELINE = [
  { year: '2010', event: 'Wanderlust founded in San Francisco by Alexandra Reeves after her 3-year world journey.' },
  { year: '2013', event: 'Expanded to Asia & Pacific — now offering 30+ destinations.' },
  { year: '2015', event: 'Named "Best Adventure Travel Agency" by Travel + Leisure. 10,000 travelers served.' },
  { year: '2018', event: 'Launched our sustainable travel initiative, offsetting 100% of trip carbon emissions.' },
  { year: '2021', event: 'Reopened stronger post-pandemic with new luxury collection and private villa packages.' },
  { year: '2025', event: '50,000+ happy travelers, 120+ countries, 4.9 average rating. Still growing.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-80 md:h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80)' }} />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative text-center text-white px-4">
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-ocean-300 font-semibold text-sm uppercase tracking-wider mb-3">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-5xl md:text-6xl font-bold mb-4">
            About <em className="font-accent not-italic text-sand-300">Wanderlust</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-lg">
            We believe travel is more than a journey — it's a transformation.
          </motion.p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-3">Who We Are</p>
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-5">Travel Curators,<br /><em className="font-accent not-italic text-ocean-600">Not Just Agents</em></h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Wanderlust was born in 2010 from a simple belief: that the world's most extraordinary experiences shouldn't be left to chance. Founded by Alexandra Reeves after a 3-year journey through 70 countries, we've spent 15 years perfecting the art of exceptional travel.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We're not a booking platform or a brochure company. We're a team of passionate, experienced travelers who personally vet every destination, accommodation, and guide we recommend. When you travel with Wanderlust, you're benefiting from thousands of hours of on-the-ground expertise distilled into a seamless, meaningful journey.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-ocean-50 rounded-2xl p-4 text-center">
                <div className="font-display text-3xl font-bold text-ocean-700 mb-1">50K+</div>
                <div className="text-gray-600 text-sm">Happy Travelers</div>
              </div>
              <div className="bg-jungle-50 rounded-2xl p-4 text-center">
                <div className="font-display text-3xl font-bold text-jungle-700 mb-1">15 Yrs</div>
                <div className="text-gray-600 text-sm">Of Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80" alt="" className="rounded-2xl h-52 w-full object-cover" />
            <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=400&q=80" alt="" className="rounded-2xl h-52 w-full object-cover mt-8" />
            <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80" alt="" className="rounded-2xl h-52 w-full object-cover -mt-4" />
            <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80" alt="" className="rounded-2xl h-52 w-full object-cover mt-4" />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="bg-gradient-to-r from-ocean-700 to-ocean-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-sand-300 font-semibold text-sm uppercase tracking-wider mb-3">Our Mission</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Making Extraordinary Travel Accessible</h3>
              <p className="text-white/70 leading-relaxed">
                To design and deliver transformative travel experiences that connect people with the world's most extraordinary places, cultures, and stories — with meticulous attention to detail, deep local knowledge, and unwavering commitment to our travelers' wellbeing.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-sand-300 font-semibold text-sm uppercase tracking-wider mb-3">Our Vision</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">A World Explored with Responsibility</h3>
              <p className="text-white/70 leading-relaxed">
                To be the world's most trusted travel company — one where every journey enriches not just the traveler, but the destinations and communities they visit. We envision a future where travel fosters global understanding, conserves natural wonders, and creates lasting positive impact.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">What Drives Us</p>
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-3">Our Core <em className="font-accent not-italic text-ocean-600">Values</em></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="text-center group">
              <div className="w-16 h-16 bg-ocean-50 group-hover:bg-ocean-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                <Icon className="w-7 h-7 text-ocean-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">The People Behind Your Journey</p>
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-3">Meet the <em className="font-accent not-italic text-ocean-600">Team</em></h2>
            <p className="text-gray-500 max-w-xl mx-auto">Each of us has traversed the globe extensively. When we recommend something, it's because we've done it ourselves.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div key={member.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="group text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full ring-4 ring-white shadow-lg group-hover:ring-ocean-300 transition-all duration-300">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-0.5">{member.name}</h3>
                <p className="text-ocean-600 text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-ocean-600 font-semibold text-sm uppercase tracking-wider mb-2">Our Journey</p>
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-3">15 Years of <em className="font-accent not-italic text-ocean-600">Excellence</em></h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-ocean-100" />
          <div className="space-y-8">
            {TIMELINE.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-6 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className={`bg-white rounded-2xl shadow-card p-4 inline-block ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <p className="text-xs text-ocean-600 font-bold mb-1">{item.year}</p>
                    <p className="text-gray-700 text-sm">{item.event}</p>
                  </div>
                </div>
                <div className="w-4 h-4 rounded-full bg-ocean-600 ring-4 ring-ocean-100 shrink-0 z-10" />
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="bg-gradient-to-br from-gray-900 to-ocean-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-ocean-400 font-semibold text-sm uppercase tracking-wider mb-2">Recognition</p>
          <h2 className="font-display text-3xl font-bold text-white mb-10">Award-Winning <em className="font-accent not-italic text-sand-300">Excellence</em></h2>
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/40">
            {['Travel + Leisure', 'Condé Nast Traveler', 'Forbes Travel', 'National Geographic', 'Lonely Planet'].map(name => (
              <div key={name} className="text-lg font-display font-semibold opacity-50 hover:opacity-80 transition-opacity cursor-default">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">Ready to Start Your Adventure?</h2>
        <p className="text-gray-500 mb-8 text-lg">Join 50,000+ travelers who've trusted us with their most precious moments.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/packages" className="btn-primary text-base px-8 py-4">Explore Packages</Link>
          <Link to="/contact" className="border-2 border-ocean-600 text-ocean-600 font-semibold px-8 py-4 rounded-full hover:bg-ocean-50 transition-colors flex items-center justify-center gap-2">
            <Award className="w-5 h-5" />Talk to an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
