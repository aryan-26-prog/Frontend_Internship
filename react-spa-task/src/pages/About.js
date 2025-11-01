import React from 'react';
import { motion } from 'framer-motion';
import TypingText from '../components/TypingText';

export default function About() {
  return (
    <motion.div 
      className="page"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h2>👤 About Us</h2>
      <TypingText />
      <p style={{ marginTop: '20px' }}>
        We are passionate developers building modern, animated, and responsive web apps using React!
      </p>
      <button className="btn-animated">Meet the Team</button>
    </motion.div>
  );
}
