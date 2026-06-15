import React from 'react';
import { Code2 } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-primary-500/20 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-primary-500 rounded-full animate-ping opacity-75"></div>
          </div>
          <Code2 size={32} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary-500" />
        </div>
        <p className="mt-4 text-gray-700 dark:text-gray-300 font-semibold animate-pulse">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;