import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Clock,
  Star,
  Download,
  X,
  ChevronDown,
  CreditCard,
  User,
  Settings,
  LogOut,
  Home,
} from 'lucide-react';

const MOCK_BOOKINGS = [
  {
    id: 'GLM-001234',
    roomName: 'Presidential Suite',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80',
    checkIn: '2025-12-15',
    checkOut: '2025-12-18',
    guests: 2,
    total: 2697,
    status: 'upcoming',
    preCheckedIn: false,
  },
  {
    id: 'GLM-001189',
    roomName: 'Deluxe Ocean View',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80',
    checkIn: '2025-11-20',
    checkOut: '2025-11-23',
    guests: 2,
    total: 1647,
    status: 'upcoming',
    preCheckedIn: true,
  },
  {
    id: 'GLM-000987',
    roomName: 'Garden Villa',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&q=80',
    checkIn: '2025-10-05',
    checkOut: '2025-10-08',
    guests: 3,
    total: 2097,
    status: 'past',
    rating: 5,
  },
  {
    id: 'GLM-000856',
    roomName: 'Romantic Bungalow',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80',
    checkIn: '2025-08-12',
    checkOut: '2025-08-15',
    guests: 2,
    total: 1797,
    status: 'past',
    rating: 4,
  },
];

const TABS = [
  { id: 'upcoming', label: 'Upcoming', count: 2 },
  { id: 'past', label: 'Past Stays', count: 2 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [expandedBooking, setExpandedBooking] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(null);

  const filteredBookings = MOCK_BOOKINGS.filter((booking) => booking.status === activeTab);

  const getStatusBadge = (booking) => {
    if (booking.status === 'upcoming') {
      const daysUntil = Math.ceil(
        (new Date(booking.checkIn) - new Date()) / (1000 * 60 * 60 * 24)
      );

      if (daysUntil <= 7) {
        return { text: `${daysUntil} days away`, color: 'bg-orange-500', pulse: true };
      }
      return { text: 'Confirmed', color: 'bg-green-500', pulse: false };
    }
    return { text: 'Completed', color: 'bg-gray-500', pulse: false };
  };

  const handleCancelBooking = (bookingId) => {
    console.log('Cancelling booking:', bookingId);
    setShowCancelModal(null);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                My Bookings
              </h1>
              <p className="text-gray-400">Manage your reservations and view past stays</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="btn-primary flex items-center space-x-2"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Home</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: User, label: 'Profile', onClick: () => {} },
            { icon: CreditCard, label: 'Payment Methods', onClick: () => {} },
            { icon: Star, label: 'Rewards', onClick: () => {} },
            { icon: Settings, label: 'Settings', onClick: () => {} },
          ].map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={action.onClick}
              className="glass-card p-4 rounded-xl hover:bg-white/5 transition-colors"
            >
              <action.icon className="w-6 h-6 text-accent-gold mx-auto mb-2" />
              <span className="text-sm text-white">{action.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass-card inline-flex p-1 rounded-xl">
            {TABS.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative px-6 py-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-accent-gold rounded-lg"
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center space-x-2 ${
                    activeTab === tab.id ? 'text-white' : 'text-gray-400'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      activeTab === tab.id
                        ? 'bg-white/20 text-white'
                        : 'bg-white/5 text-gray-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Bookings List */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {filteredBookings.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-2xl font-semibold text-white mb-2">No bookings found</h3>
                <p className="text-gray-400 mb-6">
                  {activeTab === 'upcoming'
                    ? "You don't have any upcoming reservations"
                    : "You haven't stayed with us yet"}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/rooms')}
                  className="btn-primary"
                >
                  Browse Rooms
                </motion.button>
              </motion.div>
            ) : (
              filteredBookings.map((booking, index) => {
                const badge = getStatusBadge(booking);
                const isExpanded = expandedBooking === booking.id;

                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.1 }}
                    layout
                    className="glass-card-dark rounded-2xl overflow-hidden hover:bg-white/5 transition-colors"
                  >
                    <div className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Room Image */}
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="w-full md:w-48 h-48 md:h-32 rounded-xl overflow-hidden flex-shrink-0"
                        >
                          <img
                            src={booking.image}
                            alt={booking.roomName}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        {/* Booking Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-1">
                                {booking.roomName}
                              </h3>
                              <p className="text-sm text-gray-400 font-mono">{booking.id}</p>
                            </div>

                            <div className="flex items-center space-x-2">
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className={`${badge.color} ${
                                  badge.pulse ? 'animate-pulse' : ''
                                } text-white text-xs px-3 py-1 rounded-full`}
                              >
                                {badge.text}
                              </motion.span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center space-x-2 text-gray-300">
                              <Calendar className="w-4 h-4 text-accent-gold" />
                              <span>
                                {new Date(booking.checkIn).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-300">
                              <Clock className="w-4 h-4 text-accent-gold" />
                              <span>
                                {Math.ceil(
                                  (new Date(booking.checkOut) - new Date(booking.checkIn)) /
                                    (1000 * 60 * 60 * 24)
                                )}{' '}
                                nights
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-300">
                              <User className="w-4 h-4 text-accent-gold" />
                              <span>{booking.guests} guests</span>
                            </div>
                          </div>

                          {booking.status === 'past' && booking.rating && (
                            <div className="flex items-center space-x-1 mt-3">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < booking.rating
                                      ? 'text-accent-gold fill-accent-gold'
                                      : 'text-gray-600'
                                  }`}
                                />
                              ))}
                              <span className="text-sm text-gray-400 ml-2">Your rating</span>
                            </div>
                          )}
                        </div>

                        {/* Price & Actions */}
                        <div className="flex flex-col items-end justify-between">
                          <div className="text-right mb-4">
                            <p className="text-sm text-gray-400">Total</p>
                            <p className="text-2xl font-bold text-accent-gold">
                              ${booking.total}
                            </p>
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              setExpandedBooking(isExpanded ? null : booking.id)
                            }
                            className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors"
                          >
                            <span>Details</span>
                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.div>
                          </motion.button>
                        </div>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-6 pt-6 border-t border-white/10 overflow-hidden"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {booking.status === 'upcoming' && (
                                <>
                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() =>
                                      navigate(`/pre-checkin/${booking.id}`)
                                    }
                                    className={`btn-primary ${
                                      booking.preCheckedIn ? 'opacity-50' : ''
                                    }`}
                                    disabled={booking.preCheckedIn}
                                  >
                                    {booking.preCheckedIn
                                      ? '✓ Pre-Checked In'
                                      : 'Start Pre-Check-In'}
                                  </motion.button>

                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-outline"
                                  >
                                    <Download className="w-4 h-4 mr-2 inline" />
                                    Download Confirmation
                                  </motion.button>

                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-outline"
                                  >
                                    Modify Booking
                                  </motion.button>

                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setShowCancelModal(booking.id)}
                                    className="border-2 border-red-500 text-red-500 font-semibold px-8 py-3 rounded-full hover:bg-red-500 hover:text-white transition-all"
                                  >
                                    Cancel Booking
                                  </motion.button>
                                </>
                              )}

                              {booking.status === 'past' && (
                                <>
                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-primary"
                                  >
                                    {booking.rating ? 'Edit Review' : 'Write Review'}
                                  </motion.button>

                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/rooms')}
                                    className="btn-outline"
                                  >
                                    Book Again
                                  </motion.button>

                                  <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-outline"
                                  >
                                    <Download className="w-4 h-4 mr-2 inline" />
                                    Download Receipt
                                  </motion.button>
                                </>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        {/* Cancel Confirmation Modal */}
        <AnimatePresence>
          {showCancelModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowCancelModal(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card-dark p-8 rounded-2xl max-w-md w-full"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <X className="w-8 h-8 text-red-500" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">Cancel Booking?</h3>
                  <p className="text-gray-400 mb-6">
                    Are you sure you want to cancel this reservation? This action cannot be
                    undone.
                  </p>

                  <div className="glass-card p-4 rounded-xl mb-6 text-sm text-left">
                    <p className="text-gray-400 mb-1">Cancellation Policy:</p>
                    <ul className="text-gray-300 space-y-1 list-disc list-inside">
                      <li>Free cancellation up to 7 days before check-in</li>
                      <li>50% refund 3-7 days before check-in</li>
                      <li>No refund within 3 days of check-in</li>
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowCancelModal(null)}
                      className="btn-outline flex-1"
                    >
                      Keep Booking
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCancelBooking(showCancelModal)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
                    >
                      Yes, Cancel
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
