import React, { useEffect } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const Toast = ({ message, subMessage, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in max-w-full sm:max-w-md px-2">
      <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 flex items-center space-x-3 max-w-full sm:max-w-md">
        <div className="flex-shrink-0">
          <FaCheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500" />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-gray-800 text-sm sm:text-base truncate">{message}</p>
          <p className="text-xs sm:text-sm text-gray-600 truncate">{subMessage}</p>
        </div>
      </div>
    </div>
  );
};

export default Toast;
