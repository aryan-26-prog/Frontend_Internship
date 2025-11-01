import React from 'react';
import { motion } from 'framer-motion';
import './Home.css';

export default function Home() {
  return (
    <motion.div
      className="main-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="title">🚀 ProOptimize Dashboard</h1>
      <p className="subtitle">Smart performance optimization in action!</p>

      <motion.div
        className="info-box"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <h3>⚙️ Optimized Features</h3>
        <ul>
          <li>✅ Lazy-loaded WebP images</li>
          <li>✅ Minified JS/CSS via Vite</li>
          <li>✅ PWA + Service Worker support</li>
          <li>✅ Render-blocking resource reduced</li>
        </ul>
      </motion.div>
    </motion.div>
  );
}
import LazyImage from '../components/LazyImage';
import performanceImg from '../assets/performance.webp';

<LazyImage src={performanceImg} alt="Optimized Performance" className="mt-6" />

import PerformanceChart from '../components/PerformanceChart';

<PerformanceChart />
