import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { destinations } from '../data/data';
import DestinationCard from '../components/DestinationCard';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const wishlisted = destinations.filter(d => wishlist.includes(d.id));

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <Heart className="w-8 h-8 text-coral-500 fill-current" />
          My <em className="font-accent not-italic text-ocean-600">Wishlist</em>
        </h1>
        <p className="text-gray-500">{wishlisted.length} saved destination{wishlisted.length !== 1 ? 's' : ''}</p>
      </div>

      {wishlisted.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-7xl mb-5">💛</div>
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Browse our destinations and tap the heart icon to save your favourite places to visit.
          </p>
          <Link to="/destinations" className="btn-primary text-base px-8">
            Explore Destinations
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlisted.map((dest, i) => (
            <DestinationCard key={dest.id} dest={dest} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
