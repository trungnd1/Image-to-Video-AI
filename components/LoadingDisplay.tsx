
import React from 'react';

interface LoadingDisplayProps {
  message: string;
}

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-500"></div>
);


const LoadingDisplay: React.FC<LoadingDisplayProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-2xl shadow-xl h-96">
        <LoadingSpinner />
        <p className="mt-6 text-lg text-gray-300 text-center animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingDisplay;
