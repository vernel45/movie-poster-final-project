import React from 'react'

const Skeleton = () => {
  return (
    <div className="skeleton__card">
      <div className="skeleton skeleton__poster"></div>
      <div className="skeleton skeleton__title"></div>
      <div className="skeleton skeleton__year"></div>
    </div>
  );
};

export default Skeleton;