import React, { useState, useRef } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { auth } from '../../firebase/config';
import Modal from '../ui/Modal';

const LoginScreen = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const emailRef = useRef();
  const passwordRef = useRef();

  // *** THIS IS THE KEY FEATURE ***
  // I'm updating this to allow '@example.com' for easier testing.
  const VALID_EMAIL_DOMAIN = "cgc.edu.in";
  const TEST_EMAIL_DOMAIN = "example.com";

  const handleAuthAction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    console.log("Attempting auth action for email:", email);

    try {
      if (isLoginView) {
        // --- LOGIN ---
        await signInWithEmailAndPassword(auth, email, password);
        // onAuthStateChanged will handle the rest
      } else {
        // --- SIGN UP ---
        // 1. Check email domain
        if (!email.endsWith(`@${VALID_EMAIL_DOMAIN}`) && !email.endsWith(`@${TEST_EMAIL_DOMAIN}`)) {
          throw new Error(`Sign-up is restricted to @${VALID_EMAIL_DOMAIN} or @${TEST_EMAIL_DOMAIN} email addresses for testing.`);
        }
        // 2. Create user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // 3. Send verification email
        await sendEmailVerification(userCredential.user);
        setMessage("Sign-up successful! Please check your college email for a verification link.");
        setIsLoginView(true); // Switch to login view
      }
    } catch (err) {
      console.error("Full Auth Error:", err);
      // *** CUSTOM ERROR HANDLING FOR FIREBASE CONFIG ***
      if (err.code === 'auth/operation-not-allowed') {
        setError("Firebase Error: Email/Password sign-in is not enabled. Please go to your Firebase project's Authentication > Sign-in method tab and enable the 'Email/Password' provider.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {(error || message) && (
        <Modal message={error || message} onClose={() => { setError(null); setMessage(null); }} />
      )}
      <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Campus Connect
            <span className="block text-sm font-normal text-blue-600">
              For {VALID_EMAIL_DOMAIN} (or @{TEST_EMAIL_DOMAIN} for testing)
            </span>
          </h2>
          
          <form className="space-y-6" onSubmit={handleAuthAction}>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                College Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                ref={emailRef}
                autoComplete="email"
                required
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder={`you@${VALID_EMAIL_DOMAIN} or you@${TEST_EMAIL_DOMAIN}`}
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                ref={passwordRef}
                autoComplete="current-password"
                required
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? "Processing..." : (isLoginView ? "Sign In" : "Sign Up")}
            </button>
          </form>

          <p className="text-sm text-center text-gray-600">
            {isLoginView ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => {
                setIsLoginView(!isLoginView);
                setError(null);
              }}
              className="ml-1 font-medium text-blue-600 hover:text-blue-500"
            >
              {isLoginView ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginScreen;
