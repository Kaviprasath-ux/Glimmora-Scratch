import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Bed, Maximize, Eye, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RoomCard({ room }) {
  const navigate = useNavigate();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!isHovered) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -8;
    const rotateYValue = ((x - centerX) / centerX) * 8;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        y: isHovered ? -8 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/booking/${room.id}`)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-transparent flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: isHovered ? 1 : 0.8,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-2 text-white"
          >
            <Eye className="w-5 h-5" />
            <span className="font-semibold">View Details</span>
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </motion.div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 glass-card-dark px-3 py-1.5 rounded-full flex items-center space-x-1">
          <Star className="w-4 h-4 text-accent-gold fill-accent-gold" />
          <span className="text-sm font-semibold text-white">{room.rating}</span>
          <span className="text-xs text-gray-400">({room.reviews})</span>
        </div>

        {/* Feature Badges */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          {room.features.slice(0, 2).map((feature) => (
            <span
              key={feature}
              className="glass-card px-2 py-1 rounded-full text-xs text-white"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-2xl font-display font-semibold text-white mb-2">
          {room.name}
        </h3>

        {/* Room Info */}
        <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
          <div className="flex items-center space-x-1">
            <Bed className="w-4 h-4" />
            <span>{room.beds} {room.beds === 1 ? 'Bed' : 'Beds'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Maximize className="w-4 h-4" />
            <span>{room.size}</span>
          </div>
        </div>

        {/* Features List */}
        <div className="flex flex-wrap gap-2 mb-4">
          {room.features.map((feature) => (
            <span
              key={feature}
              className="text-xs text-accent-teal bg-accent-teal/10 px-2 py-1 rounded"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <span className="text-gray-400 text-sm">From</span>
            <div className="flex items-baseline space-x-1">
              <motion.span
                key={room.price}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl font-bold text-accent-gold"
              >
                ${room.price}
              </motion.span>
              <span className="text-gray-400 text-sm">/ night</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, x: 3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 text-accent-gold font-semibold"
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
