import React, { useState } from 'react';
import { signOut, sendEmailVerification } from 'firebase/auth';
import { useAuth } from '../../firebase/auth';
import { auth } from '../../firebase/config';
import Modal from '../ui/Modal';

// Screen to show if the user's email is not yet verified.
const VerifyEmailScreen = () => {
  const { user } = useAuth();
  const [message, setMessage] = useState(null);

  const handleResendVerification = async () => {
    try {
      await sendEmailVerification(user);
      setMessage("A new verification link has been sent to your email.");
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <>
      {message && <Modal message={message} onClose={() => setMessage(null)} />}
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
        <div className="w-full max-w-md p-8 text-center bg-white rounded-xl shadow-lg text-gray-900">
          <h2 className="text-2xl font-bold">Verify Your Email</h2>
          <p className="mt-4 text-gray-600">
            We've sent a verification link to <strong>{user.email}</strong>.
          </p>
          <p className="mt-2 text-gray-600">
            Please check your inbox (and spam folder!) and click the link to activate your account.
          </p>
          <div className="mt-6 space-y-3">
            <button
              onClick={handleResendVerification}
              className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Resend Verification Email
            </button>
            <button
              onClick={handleLogout}
              className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerifyEmailScreen;
