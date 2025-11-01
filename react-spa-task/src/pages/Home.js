import React from 'react';
import { motion } from 'framer-motion';
import TypingText from '../components/TypingText';

export default function Home() {
  return (
    <motion.div 
      className="page"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h2>🏡 Home Page</h2>
      <TypingText />
      <p style={{ marginTop: '20px' }}>
        This is a beautiful single-page app built with animation, routing, and modern styling.
      </p>
      <button className="btn-animated">Get Started</button>
    </motion.div>
  );
}
