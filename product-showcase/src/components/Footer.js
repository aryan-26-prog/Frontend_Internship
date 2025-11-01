import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="footer"
    >
      <p>© 2025 Tech Innovations. All rights reserved.</p>
    </motion.footer>
  );
};

export default Footer;