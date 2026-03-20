import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Compass className="w-7 h-7 text-ocean-400" />
              <span className="font-display text-xl font-bold text-white">Wanderlust</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Crafting extraordinary travel experiences since 2010. We turn your dream destinations into unforgettable realities.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-ocean-600 flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white font-semibold text-lg mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/destinations', label: 'All Destinations' },
                { to: '/packages', label: 'Tour Packages' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-ocean-400 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display text-white font-semibold text-lg mb-4">Popular Destinations</h4>
            <ul className="space-y-2.5 text-sm">
              {['Santorini, Greece', 'Kyoto, Japan', 'Bali, Indonesia', 'Maldives', 'Machu Picchu', 'Safari, Kenya'].map(dest => (
                <li key={dest}>
                  <Link to="/destinations" className="hover:text-ocean-400 transition-colors duration-200">
                    {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-ocean-400 mt-0.5 shrink-0" />
                <span>42 Explorer Way, Suite 8<br />San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-ocean-400 shrink-0" />
                <a href="tel:+14155551234" className="hover:text-ocean-400 transition-colors">+1 (415) 555-1234</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-ocean-400 shrink-0" />
                <a href="mailto:hello@wanderlust.com" className="hover:text-ocean-400 transition-colors">hello@wanderlust.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© 2025 Wanderlust Travel Co. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
