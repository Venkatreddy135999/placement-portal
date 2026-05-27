// frontend/src/components/common/LoadingSpinner.jsx
import React from 'react';
import { ClipLoader } from 'react-spinners';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <ClipLoader color="#3b82f6" size={50} />
    </div>
  );
};

export default LoadingSpinner;