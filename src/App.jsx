import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import CookieConsent from './components/CookieConsent';
import WelcomeSplash from './components/WelcomeSplash';

// Pages
import Home from './pages/Home';
import Auth from './pages/Auth';
import Marketplace from './pages/Marketplace';
import Search from './pages/Search';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentGateway from './pages/PaymentGateway';
import CreatorStudio from './pages/CreatorStudio';
import Library from './pages/Library';
import Lounge from './pages/Lounge';
import HelpCenter from './pages/HelpCenter';
import TeamMember from './pages/TeamMember';
import Account from './pages/Account';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';

import './index.css';

function AuthGuard({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthPath = location.pathname === '/auth';
    const isOnboardingPath = location.pathname === '/onboarding';
    const hasUser = !!localStorage.getItem('ecoscholar_user');
    
    // If user is not logged in and tries to access ANY page other than auth or onboarding, block them and redirect
    if (!hasUser && !isAuthPath && !isOnboardingPath) {
      navigate('/auth');
    }
  }, [location.pathname, navigate]);

  return children;
}

function App() {
  return (
    <Router>
      <AuthGuard>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/search" element={<Search />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment-gateway" element={<PaymentGateway />} />
            <Route path="/studio" element={<CreatorStudio />} />
            <Route path="/library" element={<Library />} />
            <Route path="/lounge" element={<Lounge />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/team/:slug" element={<TeamMember />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
        <CookieConsent />
        <WelcomeSplash />
      </AuthGuard>
    </Router>
  );
}

export default App;
