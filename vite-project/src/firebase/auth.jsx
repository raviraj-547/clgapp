import React, { useState, useEffect, createContext, useContext } from 'react';
import { onAuthStateChanged, signInWithCustomToken, signInAnonymously, signOut } from 'firebase/auth';
import { auth, db } from './config';
import { LoadingScreen } from '../components/ui/LoadingScreen';

// --- (2) Auth Context ---
// We'll use React Context to manage the user's auth state.
const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false); // Tracks if onAuthStateChanged has run

  useEffect(() => {
    // This listener is the single source of truth for the user's auth state.
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setUserId(firebaseUser.uid);
      } else {
        // No user is signed in. Try to sign in with token or anonymously.
        try {
          if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
            await signInWithCustomToken(auth, __initial_auth_token);
            // onAuthStateChanged will run again with the new user
          } else {
            await signInAnonymously(auth);
            // onAuthStateChanged will run again with the anonymous user
          }
        } catch (error) {
          console.error("Anonymous sign-in failed:", error);
        }
        setUser(null);
        setUserId(null);
      }
      // Set auth ready *after* the first check has completed.
      setIsAuthReady(true);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const value = {
    user,
    userId,
    isAuthReady,
    db,
    auth,
    appId: typeof __app_id !== 'undefined' ? __app_id : 'default-app-id'
  };

  // We only render the app *after* the first auth check has finished.
  return (
    <AuthContext.Provider value={value}>
      {isAuthReady ? children : <LoadingScreen message="Initializing..." />}
    </AuthContext.Provider>
  );
};
