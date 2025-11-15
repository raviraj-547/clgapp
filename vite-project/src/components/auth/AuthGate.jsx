import React from 'react';
import { useAuth } from '../../firebase/auth';
import VerifyEmailScreen from './VerifyEmailScreen';
import LoginScreen from './LoginScreen';

// This component handles the entire sign-up/login flow.
const AuthGate = ({ children }) => {
  const { user } = useAuth();

  if (user && !user.emailVerified) {
    return <VerifyEmailScreen />;
  }
  
  // If user is null (and not anonymous, though we handle anon sign-in), show login.
  // Or, if user is anonymous (no email), show login.
  if (!user) {
    return <LoginScreen />;
  }

  return children;
};

export default AuthGate;
