import React from 'react';
import { signOut } from 'firebase/auth';
import { useAuth } from '../../firebase/auth';
import { auth } from '../../firebase/config';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { user } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  const NavButton = ({ page, label, icon }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex-1 flex flex-col sm:flex-row sm:justify-center items-center py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
        currentPage === page
          ? 'bg-blue-100 text-blue-700'
          : 'text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {icon}
      <span className="sm:ml-2">{label}</span>
    </button>
  );

  return (
    <nav className="fixed bottom-0 sm:top-0 left-0 right-0 z-10 bg-gray-800 text-white shadow-lg">
      <div className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">
          {/* Desktop/Logo */}
          <div className="hidden sm:flex items-center">
            <h1 className="text-xl font-bold">Campus Connect</h1>
          </div>
          
          {/* Mobile/Desktop Navigation */}
          <div className="flex-1 flex justify-center sm:justify-center px-2 sm:px-0">
            <div className="flex space-x-2 bg-gray-900 sm:bg-transparent p-1 sm:p-0 rounded-full sm:rounded-none w-full sm:w-auto">
              <NavButton 
                page="feed" 
                label="Feed"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a6 6 0 00-6 6c0 1.887.817 3.613 2.081 4.717L4 18h12l-2.081-5.283A5.966 5.966 0 0016 8a6 6 0 00-6-6zm-3 8a3 3 0 116 0 3 3 0 01-6 0z" /></svg>} 
              />
              <NavButton 
                page="events" 
                label="Events"
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>}
              />
            </div>
          </div>

          {/* User Info & Logout */}
          <div className="hidden sm:flex items-center">
             <span className="text-sm text-gray-300 mr-3 truncate max-w-xs">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              title="Sign Out"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Logout (simple) */}
       <button
        onClick={handleLogout}
        className="sm:hidden absolute top-3 right-3 p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700"
        title="Sign Out"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
        </svg>
      </button>
    </nav>
  );
};

export default Navbar;
