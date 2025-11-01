import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useParams, useNavigate } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: "Quantum Laptop",
    description: "Experience computing at the speed of light with our revolutionary quantum processor that performs calculations millions of times faster than traditional chips.",
    longDescription: "The Quantum Laptop redefines what's possible in mobile computing. With its 128-qubit processor, it can solve complex problems in seconds that would take conventional computers years. The 18-hour battery life and graphene cooling system ensure peak performance without overheating.",
    price: 2999,
    image: "https://via.placeholder.com/800x600?text=Quantum+Laptop",
    features: [
      "128-qubit quantum processor",
      "18-hour battery life",
      "Graphene cooling system",
      "32GB DDR6 RAM",
      "10TB quantum storage"
    ]
  },
  // Add other products similarly
];

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const detailsRef = useRef();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);

  useGSAP(() => {
    gsap.from(detailsRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power2.out"
    });
  }, []);

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    gsap.to(".add-to-cart-btn", {
      scale: 1.1,
      backgroundColor: "#4CAF50",
      duration: 0.3,
      yoyo: true,
      repeat: 1
    });
  };

  return (
    <div ref={detailsRef} className="product-details-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back to Products
      </button>
      
      <div className="product-details-grid">
        <div className="product-images">
          <div className="main-image">
            <img src={selectedImage} alt={product.name} />
          </div>
          <div className="thumbnail-container">
            <img 
              src={product.image} 
              alt={`${product.name} - 1`} 
              className="thumbnail"
              onClick={() => setSelectedImage(product.image)}
            />
            {/* Add more thumbnails if available */}
          </div>
        </div>
        
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          <p className="description">{product.longDescription}</p>
          
          <div className="features-list">
            <h3>Key Features:</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          
          <div className="quantity-selector">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
          
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart - ${product.price * quantity}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;