import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);

    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);

    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center p-8 bg-white shadow-xl rounded-2xl">
        {!isOnline ? (
          <div className="space-y-4">
            <div className="text-6xl animate-pulse">📡</div>
            <h1 className="text-3xl font-bold text-red-600">No Connection</h1>
            <p className="text-gray-600">
              Your internet seems to be taking a nap. Please check your WiFi or data.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h1 className="text-9xl font-extrabold text-gray-200">404</h1>
            <h2 className="text-2xl font-bold text-gray-800">Page Not Found</h2>
            <p className="text-gray-500">
              The link might be broken, or the page may have been moved.
            </p>
            <Link
              to="/"
              className="inline-block mt-6 px-8 py-3 bg-blue-600 text-white font-medium rounded-full shadow-lg hover:bg-blue-700 hover:shadow-blue-200 transition-all transform hover:-translate-y-1"
            >
              Back to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Error;