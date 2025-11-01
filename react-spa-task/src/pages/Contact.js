import React from 'react';
import { motion } from 'framer-motion';
import TypingText from '../components/TypingText';

export default function Contact() {
  return (
    <motion.div 
      className="page"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h2>📧 Contact Us</h2>
      <TypingText />
      <p style={{ marginTop: '20px' }}>
        We'd love to hear from you. Get in touch via email or follow us on social media!
      </p>
      <button className="btn-animated">Send a Message</button>
    </motion.div>
  );
}
