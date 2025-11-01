import React from 'react';

const LazyImage = ({ src, alt, className }) => {
  return (
    <img
      loading="lazy"
      src={src}
      alt={alt}
      className={className}
      style={{ borderRadius: "10px", maxWidth: "100%", boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}
    />
  );
};

export default LazyImage;
