import React, { useState } from 'react';
import { AuthProvider, useAuth } from './firebase/auth';
import AuthGate from './components/auth/AuthGate';
import VerifyEmailScreen from './components/auth/VerifyEmailScreen';
import Navbar from './components/layout/Navbar';
import CampusFeed from './components/feed/CampusFeed';
import EventsBoard from './components/events/EventsBoard';

// --- (7) The Main App Component ---

const AppInternal = () => {
  const { user, isAuthReady } = useAuth();
  const [currentPage, setCurrentPage] = useState('feed'); // 'feed' or 'events'

  // This is the main router for the app.
  // We only get here if isAuthReady is true.
  
  // Case 1: No user or user is anonymous -> Show Login/Sign-up
  if (!user || user.isAnonymous) {
    return <AuthGate />;
  }

  // Case 2: User exists but email is not verified -> Show Verify Screen
  if (user && !user.emailVerified) {
    return <VerifyEmailScreen />;
  }

  // Case 3: User is signed in and verified -> Show the App
  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Main content area with padding to avoid navbars */}
      <main className="max-w-4xl mx-auto px-4 pt-20 pb-20 sm:pb-8">
        {currentPage === 'feed' && <CampusFeed />}
        {currentPage === 'events' && <EventsBoard />}
      </main>
    </div>
  );
};

// --- (8) Default Export ---
// This is the entry point, wrapping the whole app in the AuthProvider.
export default function App() {
  return (
    <AuthProvider>
      <AppInternal />
    </AuthProvider>
  );
}