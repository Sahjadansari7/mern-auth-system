import React from 'react';

const Spinner = ({ fullScreen = false, size = 40 }) => {
  const spinner = (
    <div
      className="spinner"
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return (
      <div className="spinner-overlay">
        {spinner}
        <p className="spinner-text">Loading...</p>
      </div>
    );
  }

  return spinner;
};

export default Spinner;
