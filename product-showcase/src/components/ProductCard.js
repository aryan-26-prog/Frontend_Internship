import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, addToCart }) => {
  const cardRef = useRef();
  const cardInnerRef = useRef();

  useGSAP(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      const centerX = e.target.offsetWidth / 2;
      const centerY = e.target.offsetHeight / 2;
      
      gsap.to(cardInnerRef.current, {
        rotationY: (x - centerX) / 20,
        rotationX: (centerY - y) / 20,
        transformPerspective: 1000,
        ease: "power2.out",
        duration: 0.5
      });
    };

    const handleMouseLeave = () => {
      gsap.to(cardInnerRef.current, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)"
      });
    };

    cardRef.current.addEventListener('mousemove', handleMouseMove);
    cardRef.current.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cardRef.current?.removeEventListener('mousemove', handleMouseMove);
      cardRef.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleAddToCart = () => {
    addToCart(product);
    gsap.to(cardRef.current, {
      scale: 0.95,
      duration: 0.2,
      yoyo: true,
      repeat: 1
    });
  };

  return (
    <div ref={cardRef} className="product-card-container">
      <motion.div
        ref={cardInnerRef}
        className="product-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="card-glass-effect"></div>
        <div className="card-image">
          <img src={product.image} alt={product.name} />
          <div className="card-badge">New</div>
        </div>
        <div className="card-content">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="card-footer">
            <button className="cta-button" onClick={handleAddToCart}>
              <span>Add to Cart</span>
            </button>
            <div className="price-tag">${product.price}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductCard;