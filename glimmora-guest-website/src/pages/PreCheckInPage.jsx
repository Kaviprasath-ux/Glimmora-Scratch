import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import SignatureCanvas from 'react-signature-canvas';
import {
  Upload,
  X,
  Check,
  FileText,
  Calendar,
  Clock,
  Key,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Download,
} from 'lucide-react';

const STEPS = [
  { id: 1, title: 'ID Upload', icon: FileText },
  { id: 2, title: 'Preferences', icon: Clock },
  { id: 3, title: 'Signature', icon: Check },
  { id: 4, title: 'Complete', icon: Key },
];

const ARRIVAL_TIMES = [
  '10:00 AM - 12:00 PM',
  '12:00 PM - 2:00 PM',
  '2:00 PM - 4:00 PM',
  '4:00 PM - 6:00 PM',
  '6:00 PM - 8:00 PM',
  'After 8:00 PM',
];

const PREFERENCES = [
  { id: 'early-checkin', label: 'Early Check-in (if available)', icon: '🌅' },
  { id: 'late-checkout', label: 'Late Check-out (if available)', icon: '🌙' },
  { id: 'airport-pickup', label: 'Airport Pickup Service', icon: '✈️' },
  { id: 'room-cleaning', label: 'Daily Room Cleaning', icon: '🧹' },
  { id: 'extra-towels', label: 'Extra Towels', icon: '🛁' },
  { id: 'champagne', label: 'Welcome Champagne', icon: '🍾' },
];

export default function PreCheckInPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [idFile, setIdFile] = useState(null);
  const [idPreview, setIdPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  const [preferences, setPreferences] = useState([]);
  const [signature, setSignature] = useState(null);
  const sigCanvas = useRef(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setIdFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setIdPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const removeFile = () => {
    setIdFile(null);
    setIdPreview(null);
  };

  const togglePreference = (prefId) => {
    setPreferences((prev) =>
      prev.includes(prefId) ? prev.filter((id) => id !== prefId) : [...prev, prefId]
    );
  };

  const clearSignature = () => {
    sigCanvas.current?.clear();
    setSignature(null);
  };

  const saveSignature = () => {
    if (sigCanvas.current) {
      const dataURL = sigCanvas.current.toDataURL();
      setSignature(dataURL);
    }
  };

  const handleComplete = () => {
    setCurrentStep(4);
  };

  const canProceedFromStep = (step) => {
    switch (step) {
      case 1:
        return idFile !== null;
      case 2:
        return selectedTime !== null;
      case 3:
        return signature !== null;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          onClick={() => navigate('/dashboard')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to dashboard</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-display font-bold text-white mb-2">Pre-Check-In</h1>
          <p className="text-gray-400">Booking ID: {bookingId}</p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center relative z-10"
                >
                  <motion.div
                    animate={{
                      backgroundColor:
                        currentStep >= step.id
                          ? 'rgb(212, 175, 55)'
                          : 'rgba(255, 255, 255, 0.1)',
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <step.icon className="w-5 h-5 text-white" />
                    )}
                  </motion.div>
                  <span className="text-xs text-center text-gray-400">{step.title}</span>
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
                    className="h-0.5 flex-1 mx-2 origin-left"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {/* Step 1: ID Upload */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card-dark p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Upload ID Document
              </h2>
              <p className="text-gray-400 mb-6">
                Please upload a clear photo of your government-issued ID
              </p>

              {!idPreview ? (
                <motion.div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  animate={{
                    borderColor: isDragging ? 'rgb(212, 175, 55)' : 'rgba(255, 255, 255, 0.1)',
                    backgroundColor: isDragging
                      ? 'rgba(212, 175, 55, 0.05)'
                      : 'rgba(255, 255, 255, 0.02)',
                  }}
                  className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <motion.div
                    animate={{ y: isDragging ? -5 : 0 }}
                    transition={{ type: 'spring' }}
                  >
                    <Upload className="w-16 h-16 text-accent-gold mx-auto mb-4" />
                    <p className="text-white font-semibold mb-2">
                      {isDragging ? 'Drop your file here' : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-sm text-gray-400">
                      Supports: JPG, PNG, PDF (Max 10MB)
                    </p>
                  </motion.div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileSelect(e.target.files[0])}
                    className="hidden"
                  />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative"
                >
                  <img
                    src={idPreview}
                    alt="ID Preview"
                    className="w-full h-64 object-contain glass-card rounded-xl p-4"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={removeFile}
                    className="absolute top-2 right-2 w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.button>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 left-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-5 h-5 text-white" />
                  </motion.div>
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentStep(2)}
                disabled={!canProceedFromStep(1)}
                className="btn-primary w-full mt-6 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Continue</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Preferences */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card-dark p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Your Preferences
              </h2>
              <p className="text-gray-400 mb-6">
                Help us personalize your stay
              </p>

              {/* Arrival Time */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-accent-gold" />
                  <span>Expected Arrival Time</span>
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {ARRIVAL_TIMES.map((time) => (
                    <motion.button
                      key={time}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-lg text-sm transition-all ${
                        selectedTime === time
                          ? 'bg-accent-gold text-white'
                          : 'glass-card text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Additional Preferences */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  Additional Services
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PREFERENCES.map((pref, index) => (
                    <motion.label
                      key={pref.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center space-x-3 glass-card p-4 rounded-lg cursor-pointer hover:bg-white/5 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={preferences.includes(pref.id)}
                        onChange={() => togglePreference(pref.id)}
                        className="sr-only"
                      />
                      <motion.div
                        animate={{
                          backgroundColor: preferences.includes(pref.id)
                            ? 'rgb(212, 175, 55)'
                            : 'rgba(255, 255, 255, 0.1)',
                        }}
                        className="w-6 h-6 rounded border-2 border-accent-gold/50 flex items-center justify-center flex-shrink-0"
                      >
                        {preferences.includes(pref.id) && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <Check className="w-4 h-4 text-white" />
                          </motion.div>
                        )}
                      </motion.div>
                      <span className="text-2xl">{pref.icon}</span>
                      <span className="text-sm text-white">{pref.label}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentStep(1)}
                  className="btn-outline flex-1 flex items-center justify-center space-x-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentStep(3)}
                  disabled={!canProceedFromStep(2)}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Signature */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card-dark p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Digital Signature
              </h2>
              <p className="text-gray-400 mb-6">
                Please sign below to agree to the terms and conditions
              </p>

              <div className="mb-6">
                <div className="glass-card rounded-xl p-1 mb-4">
                  <SignatureCanvas
                    ref={sigCanvas}
                    canvasProps={{
                      className: 'w-full h-64 rounded-lg',
                      style: {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                    penColor="#D4AF37"
                  />
                </div>

                <div className="flex space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearSignature}
                    className="flex items-center space-x-2 px-4 py-2 glass-card rounded-lg hover:bg-white/5 transition-colors text-gray-300"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Clear</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={saveSignature}
                    className="flex items-center space-x-2 px-4 py-2 bg-accent-gold/20 text-accent-gold rounded-lg hover:bg-accent-gold hover:text-white transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>Save Signature</span>
                  </motion.button>
                </div>
              </div>

              {signature && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-4 rounded-xl mb-6"
                >
                  <div className="flex items-center space-x-2 text-green-400 mb-2">
                    <Check className="w-5 h-5" />
                    <span className="font-semibold">Signature saved</span>
                  </div>
                  <img src={signature} alt="Signature" className="h-24 opacity-50" />
                </motion.div>
              )}

              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentStep(2)}
                  className="btn-outline flex-1 flex items-center justify-center space-x-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleComplete}
                  disabled={!canProceedFromStep(3)}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <span>Complete Pre-Check-In</span>
                  <Check className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Complete */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card-dark p-8 rounded-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 10 }}
                className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent-gold to-accent-bronze rounded-full flex items-center justify-center"
              >
                <Key className="w-12 h-12 text-white" />
              </motion.div>

              <h2 className="text-3xl font-display font-bold text-white mb-4">
                Pre-Check-In Complete!
              </h2>

              <p className="text-gray-400 mb-8">
                You're all set! Your digital room key will be available 24 hours before check-in.
              </p>

              <div className="glass-card p-6 rounded-xl mb-8 text-left">
                <h3 className="font-semibold text-white mb-4">Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">ID Document Uploaded</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Arrival Time: {selectedTime}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">
                      {preferences.length} Additional Services Selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Terms & Conditions Signed</span>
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
                  Go to Dashboard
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
    </div>
  );
}
