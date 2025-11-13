import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function BookingWidget() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(2);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }

    setIsSearching(true);
    setTimeout(() => {
      navigate('/rooms', {
        state: { checkIn, checkOut, guests },
      });
    }, 1000);
  };

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card-dark p-6 rounded-3xl shadow-2xl max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Check-in Date */}
        <div className="relative">
          <label className="block text-sm text-gray-400 mb-2">Check-in</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
            <DatePicker
              selected={checkIn}
              onChange={(date) => setCheckIn(date)}
              minDate={today}
              placeholderText="Select date"
              className="input-glass w-full pl-11 cursor-pointer"
              dateFormat="MMM dd, yyyy"
            />
          </div>
        </div>

        {/* Check-out Date */}
        <div className="relative">
          <label className="block text-sm text-gray-400 mb-2">Check-out</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              minDate={checkIn || tomorrow}
              placeholderText="Select date"
              className="input-glass w-full pl-11 cursor-pointer"
              dateFormat="MMM dd, yyyy"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="relative">
          <label className="block text-sm text-gray-400 mb-2">Guests</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
            <button
              onClick={() => setShowGuestPicker(!showGuestPicker)}
              className="input-glass w-full pl-11 text-left"
            >
              {guests} {guests === 1 ? 'Guest' : 'Guests'}
            </button>

            {/* Guest Picker Dropdown */}
            {showGuestPicker && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 w-full glass-card-dark rounded-xl p-4 z-20"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white">Guests</span>
                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-8 h-8 rounded-full bg-accent-gold/20 text-accent-gold hover:bg-accent-gold hover:text-white transition-colors"
                    >
                      -
                    </motion.button>
                    <span className="w-8 text-center font-semibold">{guests}</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setGuests(Math.min(10, guests + 1))}
                      className="w-8 h-8 rounded-full bg-accent-gold/20 text-accent-gold hover:bg-accent-gold hover:text-white transition-colors"
                    >
                      +
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSearch}
            disabled={isSearching}
            className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Search className="w-5 h-5" />
              </motion.div>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Search</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Quick Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 pt-4 border-t border-white/10 flex items-center justify-center space-x-4 text-sm text-gray-400"
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span>Rooms Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-accent-gold" />
          <span>Beachfront Location</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
