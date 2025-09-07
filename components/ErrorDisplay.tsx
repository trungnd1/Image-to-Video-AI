
import React from 'react';

interface ErrorDisplayProps {
  message: string;
  onRetry: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onRetry }) => {
  return (
    <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg relative" role="alert">
        <strong className="font-bold">Generation Failed: </strong>
        <span className="block sm:inline">{message}</span>
        <button 
            onClick={onRetry}
            className="mt-2 text-sm font-semibold underline hover:text-white"
        >
            Try again
        </button>
    </div>
  );
};

export default ErrorDisplay;
