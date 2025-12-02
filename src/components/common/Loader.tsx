import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="loading-spinner"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  );
};

export default Loader;