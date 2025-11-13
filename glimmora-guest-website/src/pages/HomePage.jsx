import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Star, Sparkles, MapPin, Calendar, Users } from 'lucide-react';
import BookingWidget from '../components/booking/BookingWidget';
import RoomCard from '../components/booking/RoomCard';

const FEATURED_ROOMS = [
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
  },
];

const STATS = [
  { value: 250, label: 'Luxury Rooms', suffix: '+' },
  { value: 98, label: 'Guest Satisfaction', suffix: '%' },
  { value: 15, label: 'Years Excellence', suffix: '+' },
  { value: 50, label: 'Countries Served', suffix: '+' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary-navy to-accent-gold/20"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        />

        {/* Background Image with Parallax */}
        <motion.div
          style={{ y, scale }}
          className="absolute inset-0 opacity-30"
        >
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
            alt="Luxury Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-dark/50 to-primary-dark" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-accent-gold" />
            <span className="text-sm text-accent-gold font-medium">5-Star Luxury Experience</span>
          </motion.div>

          {/* Main Heading with Stagger Effect */}
          <div className="mb-6 overflow-hidden">
            {['Experience', 'Unparalleled', 'Luxury'].map((word, index) => (
              <motion.h1
                key={word}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  type: 'spring',
                  damping: 12,
                }}
                className="text-5xl md:text-7xl font-display font-bold text-white text-shadow-lg"
              >
                {word}
              </motion.h1>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            Indulge in world-class amenities, breathtaking views, and exceptional service
            at Glimmora - where every moment becomes a cherished memory
          </motion.p>

          {/* Booking Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 1,
              type: 'spring',
              damping: 15,
              stiffness: 200,
            }}
          >
            <BookingWidget />
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
            <span className="text-sm text-gray-400">Scroll to explore</span>
            <ChevronDown className="w-6 h-6 text-accent-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-primary-navy to-primary-dark" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: 'spring', damping: 10 }}
                  className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                >
                  {stat.value}{stat.suffix}
                </motion.div>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <Star className="w-8 h-8 text-accent-gold" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Featured Accommodations
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover our most sought-after suites, each designed to provide the ultimate in comfort and elegance
            </p>
          </motion.div>

          {/* Room Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_ROOMS.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <RoomCard room={room} />
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rooms')}
              className="btn-primary"
            >
              View All Rooms
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-primary-navy/50 to-primary-dark" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              World-Class Amenities
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Every detail crafted for your ultimate comfort and satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🏊', title: 'Infinity Pool', desc: 'Olympic-sized rooftop pool with panoramic views' },
              { icon: '🧘', title: 'Luxury Spa', desc: 'Full-service spa with premium treatments' },
              { icon: '🍽️', title: 'Fine Dining', desc: 'Michelin-starred restaurants on-site' },
              { icon: '🏋️', title: 'Fitness Center', desc: '24/7 state-of-the-art gym facilities' },
              { icon: '🚗', title: 'Valet Service', desc: 'Complimentary valet parking' },
              { icon: '✈️', title: 'Concierge', desc: 'Personal concierge for all your needs' },
            ].map((amenity, index) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="text-4xl mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{amenity.title}</h3>
                <p className="text-gray-400">{amenity.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-primary-dark/80 backdrop-blur-sm" />
        </motion.div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Ready for Your Dream Getaway?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book now and receive up to 20% off your first stay
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rooms')}
              className="btn-primary text-lg px-12 py-4"
            >
              Book Your Stay
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
