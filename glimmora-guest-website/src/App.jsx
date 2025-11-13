import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const RoomSearchPage = lazy(() => import('./pages/RoomSearchPage'));
const BookingCheckoutPage = lazy(() => import('./pages/BookingCheckoutPage'));
const PreCheckInPage = lazy(() => import('./pages/PreCheckInPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

// Components
import ChatWidget from './components/chat/ChatWidget';
import LoadingScreen from './components/common/LoadingScreen';
import PageTransition from './components/common/PageTransition';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/rooms" element={<PageTransition><RoomSearchPage /></PageTransition>} />
        <Route path="/booking/:roomId" element={<PageTransition><BookingCheckoutPage /></PageTransition>} />
        <Route path="/pre-checkin/:bookingId" element={<PageTransition><PreCheckInPage /></PageTransition>} />
        <Route path="/dashboard" element={<PageTransition><DashboardPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary-dark text-white">
        <Suspense fallback={<LoadingScreen />}>
          <AnimatedRoutes />
        </Suspense>
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
