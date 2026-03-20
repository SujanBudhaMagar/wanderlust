import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react';

const CONTACT_INFO = [
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-1234', sub: 'Mon–Fri 9am–7pm PST', href: 'tel:+14155551234' },
  { icon: Mail, label: 'Email', value: 'hello@wanderlust.com', sub: 'We reply within 4 hours', href: 'mailto:hello@wanderlust.com' },
  { icon: MapPin, label: 'Office', value: '42 Explorer Way, Suite 8', sub: 'San Francisco, CA 94105', href: '#' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri: 9am–7pm', sub: 'Sat: 10am–4pm (Emergency 24/7)', href: null },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-72 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=1600&q=80)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="relative text-center text-white px-4">
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-ocean-300 font-semibold text-sm uppercase tracking-wider mb-3">Get in Touch</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-5xl md:text-6xl font-bold mb-3">
            Contact <em className="font-accent not-italic text-sand-300">Us</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-md mx-auto">
            Have a question? Ready to start planning? Our team of travel experts is here to help.
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Let's Plan Your Dream Trip</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Whether you have a specific destination in mind or just know you need a vacation, we're here to craft the perfect journey for you.
              </p>
            </div>

            <div className="space-y-4">
              {CONTACT_INFO.map(({ icon: Icon, label, value, sub, href }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-card"
                >
                  <div className="w-11 h-11 bg-ocean-50 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-ocean-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold text-gray-900 hover:text-ocean-600 transition-colors text-sm">{value}</a>
                    ) : (
                      <p className="font-semibold text-gray-900 text-sm">{value}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick responses */}
            <div className="bg-gradient-to-br from-ocean-50 to-jungle-50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-5 h-5 text-ocean-600" />
                <h3 className="font-semibold text-gray-900 text-sm">Quick Response Guarantee</h3>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                We respond to all inquiries within 4 business hours. For urgent travel needs, call us directly — we have 24/7 emergency support for travelers on the road.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-jungle-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-jungle-600" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-gray-900 mb-3">Message Sent!</h3>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Thanks, <strong>{form.name}</strong>! We've received your message and will get back to you at <strong>{form.email}</strong> within 4 hours.
                  </p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="btn-primary mt-6">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                        <input required type="text" value={form.name} onChange={set('name')} placeholder="Alexandra Smith" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                        <input required type="email" value={form.email} onChange={set('email')} placeholder="alex@example.com" className="input-field" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                        <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                        <select required value={form.subject} onChange={set('subject')} className="input-field cursor-pointer">
                          <option value="">Select a topic...</option>
                          <option value="booking">Trip Booking</option>
                          <option value="custom">Custom Itinerary</option>
                          <option value="existing">Existing Booking</option>
                          <option value="general">General Inquiry</option>
                          <option value="corporate">Corporate Travel</option>
                          <option value="honeymoon">Honeymoon & Special Occasions</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={set('message')}
                        placeholder="Tell us about your dream trip — destination, travel dates, group size, special requirements..."
                        className="input-field resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center text-base py-4"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">Find Us</h2>
          <div className="bg-gray-100 rounded-2xl overflow-hidden h-72 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=50)' }} />
            <div className="relative text-center">
              <MapPin className="w-12 h-12 text-ocean-600 mx-auto mb-3" />
              <p className="font-display font-bold text-gray-800 text-xl">Wanderlust Travel Co.</p>
              <p className="text-gray-600">42 Explorer Way, Suite 8 · San Francisco, CA 94105</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-ocean-600 text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-ocean-700 transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
