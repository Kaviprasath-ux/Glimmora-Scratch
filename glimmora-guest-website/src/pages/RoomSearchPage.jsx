import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Filter, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import RoomCard from '../components/booking/RoomCard';
import SkeletonCard from '../components/common/SkeletonCard';

const ALL_ROOMS = [
  {
    id: 1,
    name: 'Presidential Suite',
    price: 899,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    rating: 5.0,
    reviews: 127,
    beds: 2,
    size: '120m²',
    features: ['Ocean View', 'Private Balcony', 'Jacuzzi'],
    category: 'suite',
  },
  {
    id: 2,
    name: 'Deluxe Ocean View',
    price: 549,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    rating: 4.9,
    reviews: 203,
    beds: 1,
    size: '85m²',
    features: ['Ocean View', 'King Bed', 'Mini Bar'],
    category: 'deluxe',
  },
  {
    id: 3,
    name: 'Garden Villa',
    price: 699,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    rating: 4.8,
    reviews: 156,
    beds: 2,
    size: '95m²',
    features: ['Garden Access', 'Private Pool', 'Outdoor Shower'],
    category: 'villa',
  },
  {
    id: 4,
    name: 'Executive Suite',
    price: 749,
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80',
    rating: 4.9,
    reviews: 98,
    beds: 1,
    size: '100m²',
    features: ['City View', 'Work Desk', 'Meeting Room Access'],
    category: 'suite',
  },
  {
    id: 5,
    name: 'Family Suite',
    price: 649,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    rating: 4.7,
    reviews: 184,
    beds: 3,
    size: '110m²',
    features: ['Kids Area', 'Kitchenette', 'Two Bathrooms'],
    category: 'suite',
  },
  {
    id: 6,
    name: 'Romantic Bungalow',
    price: 599,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    rating: 5.0,
    reviews: 142,
    beds: 1,
    size: '75m²',
    features: ['Private Beach', 'Canopy Bed', 'Outdoor Bath'],
    category: 'bungalow',
  },
  {
    id: 7,
    name: 'Penthouse Suite',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    rating: 5.0,
    reviews: 67,
    beds: 3,
    size: '200m²',
    features: ['Rooftop Terrace', 'Private Pool', 'Butler Service'],
    category: 'suite',
  },
  {
    id: 8,
    name: 'Spa Villa',
    price: 799,
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
    rating: 4.9,
    reviews: 121,
    beds: 2,
    size: '130m²',
    features: ['Private Spa', 'Sauna', 'Yoga Deck'],
    category: 'villa',
  },
];

const FILTERS = {
  priceRanges: [
    { label: 'Under $500', min: 0, max: 500 },
    { label: '$500 - $700', min: 500, max: 700 },
    { label: '$700 - $1000', min: 700, max: 1000 },
    { label: 'Over $1000', min: 1000, max: Infinity },
  ],
  categories: ['All', 'suite', 'deluxe', 'villa', 'bungalow'],
  beds: [1, 2, 3],
  features: ['Ocean View', 'Private Pool', 'Jacuzzi', 'Private Balcony', 'Garden Access'],
};

export default function RoomSearchPage() {
  const location = useLocation();
  const searchParams = location.state || {};

  const [isLoading, setIsLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const [filters, setFilters] = useState({
    priceRange: null,
    category: 'All',
    beds: null,
    features: [],
  });

  // Simulate loading
  useEffect(() => {
    setTimeout(() => {
      setRooms(ALL_ROOMS);
      setFilteredRooms(ALL_ROOMS);
      setIsLoading(false);
    }, 1500);
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...rooms];

    // Price filter
    if (filters.priceRange) {
      result = result.filter(
        (room) => room.price >= filters.priceRange.min && room.price <= filters.priceRange.max
      );
    }

    // Category filter
    if (filters.category !== 'All') {
      result = result.filter((room) => room.category === filters.category);
    }

    // Beds filter
    if (filters.beds) {
      result = result.filter((room) => room.beds === filters.beds);
    }

    // Features filter
    if (filters.features.length > 0) {
      result = result.filter((room) =>
        filters.features.some((feature) => room.features.includes(feature))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // recommended - keep original order
        break;
    }

    setFilteredRooms(result);
  }, [filters, rooms, sortBy]);

  const toggleFeatureFilter = (feature) => {
    setFilters((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: null,
      category: 'All',
      beds: null,
      features: [],
    });
  };

  const activeFilterCount =
    (filters.priceRange ? 1 : 0) +
    (filters.category !== 'All' ? 1 : 0) +
    (filters.beds ? 1 : 0) +
    filters.features.length;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Find Your Perfect Stay
          </h1>
          <p className="text-gray-400">
            {searchParams.checkIn && searchParams.checkOut
              ? `${new Date(searchParams.checkIn).toLocaleDateString()} - ${new Date(
                  searchParams.checkOut
                ).toLocaleDateString()} • ${searchParams.guests} guests`
              : 'Explore our luxury accommodations'}
          </p>
        </motion.div>

        {/* Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 glass-card p-4 rounded-xl"
        >
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-accent-gold/20 text-accent-gold rounded-lg hover:bg-accent-gold hover:text-white transition-colors focus-visible-ring"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 bg-accent-gold text-white rounded-full text-xs flex items-center justify-center"
                >
                  {activeFilterCount}
                </motion.span>
              )}
            </motion.button>

            {activeFilterCount > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearFilters}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Clear all
              </motion.button>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm">
              {filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'} found
            </span>

            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center space-x-2 px-4 py-2 glass-card rounded-lg hover:bg-white/5 transition-colors focus-visible-ring"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span className="text-sm">Sort</span>
                <ChevronDown className="w-4 h-4" />
              </motion.button>

              <AnimatePresence>
                {showSortMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-48 glass-card-dark rounded-xl p-2 z-20"
                  >
                    {[
                      { value: 'recommended', label: 'Recommended' },
                      { value: 'price-low', label: 'Price: Low to High' },
                      { value: 'price-high', label: 'Price: High to Low' },
                      { value: 'rating', label: 'Highest Rated' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setShowSortMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          sortBy === option.value
                            ? 'bg-accent-gold text-white'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Filter Sidebar */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, x: -300, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, x: -300, height: 0 }}
              className="mb-8 glass-card-dark rounded-xl p-6 overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Price Range */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Price Range</h3>
                  <div className="space-y-2">
                    {FILTERS.priceRanges.map((range) => (
                      <label
                        key={range.label}
                        className="flex items-center space-x-2 cursor-pointer group"
                      >
                        <div className="relative">
                          <input
                            type="radio"
                            name="priceRange"
                            checked={filters.priceRange?.label === range.label}
                            onChange={() => setFilters({ ...filters, priceRange: range })}
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded border-2 transition-colors ${
                              filters.priceRange?.label === range.label
                                ? 'border-accent-gold bg-accent-gold'
                                : 'border-gray-500 group-hover:border-accent-gold'
                            }`}
                          >
                            {filters.priceRange?.label === range.label && (
                              <motion.svg
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                className="w-full h-full text-white"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                              >
                                <motion.path d="M5 13l4 4L19 7" />
                              </motion.svg>
                            )}
                          </div>
                        </div>
                        <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                          {range.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Room Type</h3>
                  <div className="space-y-2">
                    {FILTERS.categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setFilters({ ...filters, category })}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors capitalize ${
                          filters.category === category
                            ? 'bg-accent-gold text-white'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Beds */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Number of Beds</h3>
                  <div className="space-y-2">
                    {FILTERS.beds.map((bedCount) => (
                      <button
                        key={bedCount}
                        onClick={() =>
                          setFilters({
                            ...filters,
                            beds: filters.beds === bedCount ? null : bedCount,
                          })
                        }
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          filters.beds === bedCount
                            ? 'bg-accent-gold text-white'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                      >
                        {bedCount} {bedCount === 1 ? 'Bed' : 'Beds'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Features</h3>
                  <div className="space-y-2">
                    {FILTERS.features.map((feature) => (
                      <label
                        key={feature}
                        className="flex items-center space-x-2 cursor-pointer group"
                      >
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={filters.features.includes(feature)}
                            onChange={() => toggleFeatureFilter(feature)}
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded border-2 transition-colors ${
                              filters.features.includes(feature)
                                ? 'border-accent-gold bg-accent-gold'
                                : 'border-gray-500 group-hover:border-accent-gold'
                            }`}
                          >
                            {filters.features.includes(feature) && (
                              <motion.svg
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                className="w-full h-full text-white"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                              >
                                <motion.path d="M5 13l4 4L19 7" />
                              </motion.svg>
                            )}
                          </div>
                        </div>
                        <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                          {feature}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filter Pills */}
        <AnimatePresence>
          {activeFilterCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {filters.priceRange && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center space-x-2 glass-card px-3 py-1.5 rounded-full text-sm"
                >
                  <span>{filters.priceRange.label}</span>
                  <button
                    onClick={() => setFilters({ ...filters, priceRange: null })}
                    className="hover:text-accent-gold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.span>
              )}
              {filters.category !== 'All' && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center space-x-2 glass-card px-3 py-1.5 rounded-full text-sm capitalize"
                >
                  <span>{filters.category}</span>
                  <button
                    onClick={() => setFilters({ ...filters, category: 'All' })}
                    className="hover:text-accent-gold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.span>
              )}
              {filters.beds && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center space-x-2 glass-card px-3 py-1.5 rounded-full text-sm"
                >
                  <span>{filters.beds} Beds</span>
                  <button
                    onClick={() => setFilters({ ...filters, beds: null })}
                    className="hover:text-accent-gold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.span>
              )}
              {filters.features.map((feature) => (
                <motion.span
                  key={feature}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center space-x-2 glass-card px-3 py-1.5 rounded-full text-sm"
                >
                  <span>{feature}</span>
                  <button
                    onClick={() => toggleFeatureFilter(feature)}
                    className="hover:text-accent-gold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <SkeletonCard />
                </motion.div>
              ))
            : filteredRooms.map((room, index) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  <RoomCard room={room} />
                </motion.div>
              ))}
        </div>

        {/* No Results */}
        {!isLoading && filteredRooms.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-white mb-2">No rooms found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your filters to see more results
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearFilters}
              className="btn-primary"
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
