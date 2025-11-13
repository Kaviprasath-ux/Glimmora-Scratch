import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  CreditCard,
  User,
  Mail,
  Phone,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';

const personalInfoSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
});

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Card number must be 16 digits'),
  cardName: z.string().min(3, 'Name on card is required'),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'Invalid expiry format (MM/YY)'),
  cvv: z.string().min(3, 'CVV must be 3 digits'),
});

const ROOM_DATA = {
  name: 'Presidential Suite',
  price: 899,
  image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
  features: ['Ocean View', 'Private Balcony', 'Jacuzzi'],
};

const STEPS = [
  { id: 1, title: 'Guest Details', icon: User },
  { id: 2, title: 'Payment', icon: CreditCard },
  { id: 3, title: 'Confirmation', icon: Check },
];

export default function BookingCheckoutPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingData, setBookingData] = useState({});
  const [showCardFront, setShowCardFront] = useState(true);

  const {
    register: registerPersonal,
    handleSubmit: handleSubmitPersonal,
    formState: { errors: errorsPersonal },
  } = useForm({
    resolver: zodResolver(personalInfoSchema),
  });

  const {
    register: registerPayment,
    handleSubmit: handleSubmitPayment,
    formState: { errors: errorsPayment },
    watch,
  } = useForm({
    resolver: zodResolver(paymentSchema),
  });

  const cardNumber = watch('cardNumber');
  const cardName = watch('cardName');
  const expiry = watch('expiry');

  const onPersonalInfoSubmit = (data) => {
    setBookingData({ ...bookingData, ...data });
    setCurrentStep(2);
  };

  const onPaymentSubmit = (data) => {
    setBookingData({ ...bookingData, ...data });
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(3);

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 2000);
  };

  const formatCardNumber = (value) => {
    if (!value) return '';
    return value.replace(/\s/g, '').match(/.{1,4}/g)?.join(' ') || '';
  };

  const nights = 3;
  const subtotal = ROOM_DATA.price * nights;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to rooms</span>
        </motion.button>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center space-x-4">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    animate={{
                      backgroundColor:
                        currentStep >= step.id
                          ? 'rgb(212, 175, 55)'
                          : 'rgba(255, 255, 255, 0.1)',
                      scale: currentStep === step.id ? 1.1 : 1,
                    }}
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2 relative"
                  >
                    {currentStep > step.id ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <Check className="w-6 h-6 text-white" />
                      </motion.div>
                    ) : (
                      <step.icon className="w-6 h-6 text-white" />
                    )}

                    {currentStep === step.id && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-accent-gold"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.3, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                  <span
                    className={`text-sm ${
                      currentStep >= step.id ? 'text-white' : 'text-gray-500'
                    }`}
                  >
                    {step.title}
                  </span>
                </motion.div>

                {index < STEPS.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: 1,
                      backgroundColor:
                        currentStep > step.id
                          ? 'rgb(212, 175, 55)'
                          : 'rgba(255, 255, 255, 0.1)',
                    }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="w-24 h-1 mx-4 origin-left"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card-dark p-8 rounded-2xl"
                >
                  <h2 className="text-3xl font-display font-bold text-white mb-6">
                    Guest Information
                  </h2>

                  <form onSubmit={handleSubmitPersonal(onPersonalInfoSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* First Name */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">First Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                          <input
                            {...registerPersonal('firstName')}
                            type="text"
                            className="input-glass w-full pl-11"
                            placeholder="John"
                          />
                        </div>
                        {errorsPersonal.firstName && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm mt-1"
                          >
                            {errorsPersonal.firstName.message}
                          </motion.p>
                        )}
                      </div>

                      {/* Last Name */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Last Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                          <input
                            {...registerPersonal('lastName')}
                            type="text"
                            className="input-glass w-full pl-11"
                            placeholder="Doe"
                          />
                        </div>
                        {errorsPersonal.lastName && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm mt-1"
                          >
                            {errorsPersonal.lastName.message}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                        <input
                          {...registerPersonal('email')}
                          type="email"
                          className="input-glass w-full pl-11"
                          placeholder="john.doe@example.com"
                        />
                      </div>
                      {errorsPersonal.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm mt-1"
                        >
                          {errorsPersonal.email.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                        <input
                          {...registerPersonal('phone')}
                          type="tel"
                          className="input-glass w-full pl-11"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      {errorsPersonal.phone && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm mt-1"
                        >
                          {errorsPersonal.phone.message}
                        </motion.p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                      <span>Continue to Payment</span>
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </form>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card-dark p-8 rounded-2xl"
                >
                  <h2 className="text-3xl font-display font-bold text-white mb-6">
                    Payment Details
                  </h2>

                  {/* Credit Card Preview */}
                  <motion.div
                    className="mb-8 perspective-1000"
                    style={{ perspective: '1000px' }}
                  >
                    <motion.div
                      animate={{ rotateY: showCardFront ? 0 : 180 }}
                      transition={{ duration: 0.6 }}
                      style={{
                        transformStyle: 'preserve-3d',
                        position: 'relative',
                        height: '200px',
                      }}
                    >
                      {/* Card Front */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-accent-gold via-accent-bronze to-accent-gold rounded-2xl p-6 shadow-2xl"
                        style={{
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <div className="flex flex-col justify-between h-full">
                          <div className="flex justify-between items-start">
                            <div className="w-12 h-12 glass-card rounded-lg" />
                            <CreditCard className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <div className="text-xl font-mono text-white mb-4 tracking-wider">
                              {formatCardNumber(cardNumber) || '•••• •••• •••• ••••'}
                            </div>
                            <div className="flex justify-between">
                              <div>
                                <p className="text-xs text-white/70">Card Holder</p>
                                <p className="text-sm text-white font-semibold">
                                  {cardName || 'YOUR NAME'}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-white/70">Expires</p>
                                <p className="text-sm text-white font-semibold">
                                  {expiry || 'MM/YY'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Card Back */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl"
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                      >
                        <div className="h-12 bg-black mt-6" />
                        <div className="p-6">
                          <div className="bg-white h-10 rounded flex items-center justify-end pr-4 text-black font-mono">
                            {watch('cvv') || '•••'}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  <form onSubmit={handleSubmitPayment(onPaymentSubmit)} className="space-y-6">
                    {/* Card Number */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Card Number</label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                        <input
                          {...registerPayment('cardNumber')}
                          type="text"
                          maxLength="16"
                          onFocus={() => setShowCardFront(true)}
                          className="input-glass w-full pl-11"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      {errorsPayment.cardNumber && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm mt-1"
                        >
                          {errorsPayment.cardNumber.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Card Name */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Name on Card</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                        <input
                          {...registerPayment('cardName')}
                          type="text"
                          onFocus={() => setShowCardFront(true)}
                          className="input-glass w-full pl-11"
                          placeholder="JOHN DOE"
                        />
                      </div>
                      {errorsPayment.cardName && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm mt-1"
                        >
                          {errorsPayment.cardName.message}
                        </motion.p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      {/* Expiry */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Expiry Date</label>
                        <input
                          {...registerPayment('expiry')}
                          type="text"
                          maxLength="5"
                          onFocus={() => setShowCardFront(true)}
                          className="input-glass w-full"
                          placeholder="MM/YY"
                        />
                        {errorsPayment.expiry && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm mt-1"
                          >
                            {errorsPayment.expiry.message}
                          </motion.p>
                        )}
                      </div>

                      {/* CVV */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">CVV</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent-gold pointer-events-none" />
                          <input
                            {...registerPayment('cvv')}
                            type="text"
                            maxLength="3"
                            onFocus={() => setShowCardFront(false)}
                            onBlur={() => setShowCardFront(true)}
                            className="input-glass w-full pl-11"
                            placeholder="123"
                          />
                        </div>
                        {errorsPayment.cvv && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm mt-1"
                          >
                            {errorsPayment.cvv.message}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setCurrentStep(1)}
                        className="btn-outline flex-1 flex items-center justify-center space-x-2"
                      >
                        <ChevronLeft className="w-5 h-5" />
                        <span>Back</span>
                      </motion.button>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isProcessing}
                        className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            >
                              <CreditCard className="w-5 h-5" />
                            </motion.div>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <span>Complete Booking</span>
                            <Check className="w-5 h-5" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card-dark p-8 rounded-2xl text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="w-24 h-24 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>
                  </motion.div>

                  <h2 className="text-3xl font-display font-bold text-white mb-4">
                    Booking Confirmed!
                  </h2>

                  <p className="text-gray-400 mb-8">
                    Your reservation has been successfully confirmed. A confirmation email has been
                    sent to {bookingData.email}
                  </p>

                  <div className="glass-card p-6 rounded-xl mb-8 text-left">
                    <h3 className="font-semibold text-white mb-4">Booking Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Booking ID:</span>
                        <span className="text-white font-mono">GLM-{Date.now().toString().slice(-6)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Guest:</span>
                        <span className="text-white">
                          {bookingData.firstName} {bookingData.lastName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Room:</span>
                        <span className="text-white">{ROOM_DATA.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total:</span>
                        <span className="text-accent-gold font-semibold">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('/dashboard')}
                      className="btn-primary flex-1"
                    >
                      View My Bookings
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('/')}
                      className="btn-outline flex-1"
                    >
                      Back to Home
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card-dark p-6 rounded-2xl sticky top-24"
            >
              <h3 className="text-xl font-semibold text-white mb-4">Booking Summary</h3>

              <img
                src={ROOM_DATA.image}
                alt={ROOM_DATA.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h4 className="text-lg font-semibold text-white mb-2">{ROOM_DATA.name}</h4>

              <div className="flex flex-wrap gap-2 mb-4">
                {ROOM_DATA.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs text-accent-teal bg-accent-teal/10 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t border-white/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">${ROOM_DATA.price} × {nights} nights</span>
                  <motion.span
                    key={subtotal}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-white"
                  >
                    ${subtotal.toFixed(2)}
                  </motion.span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Taxes & fees</span>
                  <motion.span
                    key={tax}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-white"
                  >
                    ${tax.toFixed(2)}
                  </motion.span>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/10">
                  <span className="text-white font-semibold">Total</span>
                  <motion.span
                    key={total}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-accent-gold font-bold text-lg"
                  >
                    ${total.toFixed(2)}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
