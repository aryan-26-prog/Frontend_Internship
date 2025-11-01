import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cartItems, setCartItems }) => {
  const cartRef = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    gsap.from(".cart-item", {
      x: -50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "power2.out"
    });
  }, [cartItems]);

  const removeItem = (index) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
    
    // Animation when item is removed
    gsap.to(`.cart-item:nth-child(${index + 1})`, {
      x: 100,
      opacity: 0,
      duration: 0.3,
      onComplete: () => setCartItems(newItems)
    });
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  return (
    <div ref={cartRef} className="cart-container">
      <h1>Your Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p>${item.price} x {item.quantity || 1}</p>
                </div>
                <button 
                  className="remove-item"
                  onClick={() => removeItem(index)}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h2>Total: ${calculateTotal()}</h2>
            <button 
              className="checkout-btn"
              onClick={() => {
                gsap.to(".checkout-btn", {
                  scale: 0.9,
                  duration: 0.2,
                  yoyo: true,
                  repeat: 1
                });
                // In a real app, this would navigate to checkout
                alert(`Proceeding to checkout with $${calculateTotal()}`);
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;