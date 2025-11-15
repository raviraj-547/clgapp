import React from 'react';

// A simple modal for notifications (replaces alert())
const Modal = ({ message, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
    <div className="p-6 bg-white rounded-lg shadow-xl max-w-sm w-full mx-4">
      <h3 className="text-lg font-medium text-gray-900">Notification</h3>
      <p className="mt-2 text-sm text-gray-600">{message}</p>
      <div className="mt-4 flex justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          OK
        </button>
      </div>
    </div>
  </div>
);

export default Modal;
