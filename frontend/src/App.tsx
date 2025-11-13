import { useState } from 'react';
import React from 'react';

import { motion, AnimatePresence } from "framer-motion";
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import PhotoUpload from './components/PhotoUpload';
import Dashboard from './components/Dashboard';
import SubscriptionPage from './components/SubscriptionPage';
import './styles/globals.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'photo-upload' | 'dashboard'>('landing');
  const [user, setUser] = useState<any>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [showSubscription, setShowSubscription] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const handleLogin = (email: string, password: string) => {
    setUser({ name: 'John Doe', email, goal: 'weight_loss' });
    setCurrentPage('dashboard');
  };

  const handleSignup = (name: string, email: string, password: string, goal: string) => {
    setUser({ name, email, goal });
    setCurrentPage('photo-upload');
  };

  const handlePhotoUpload = (photoUrl: string) => {
    setUserPhoto(photoUrl);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setUserPhoto(null);
    setIsPremium(false);
    setCurrentPage('landing');
  };

  const handleSubscribe = (plan: string) => {
    setIsPremium(true);
    setShowSubscription(false);
    // Show success notification
    alert(`Successfully subscribed to ${plan} plan!`);
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <LandingPage
            key="landing"
            onGetStarted={() => setCurrentPage('signup')}
            onLogin={() => setCurrentPage('login')}
          />
        )}
        {currentPage === 'login' && (
          <LoginPage
            key="login"
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentPage('signup')}
          />
        )}
        {currentPage === 'signup' && (
          <SignupPage
            key="signup"
            onSignup={handleSignup}
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        )}
        {currentPage === 'photo-upload' && user && (
          <PhotoUpload
            key="photo-upload"
            user={user}
            onPhotoUpload={handlePhotoUpload}
            onSkip={() => setCurrentPage('dashboard')}
          />
        )}
        {currentPage === 'dashboard' && user && (
          <Dashboard
            key="dashboard"
            user={user}
            userPhoto={userPhoto}
            onLogout={handleLogout}
            onSubscribe={() => setShowSubscription(true)}
            isPremium={isPremium}
          />
        )}
      </AnimatePresence>

      {/* Subscription Modal */}
      {showSubscription && (
        <SubscriptionPage
          onClose={() => setShowSubscription(false)}
          onSubscribe={handleSubscribe}
        />
      )}
    </div>
  );
}