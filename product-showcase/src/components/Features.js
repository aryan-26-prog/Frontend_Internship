import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const containerRef = useRef();
  const featuresRef = useRef();
  
  const features = [
    { 
      title: "Ultra Fast", 
      icon: "⚡", 
      desc: "Lightning speed performance with quantum processing",
      color: "#f6d365",
      gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
    },
    { 
      title: "Eco Friendly", 
      icon: "🌱", 
      desc: "Made with 100% sustainable and biodegradable materials",
      color: "#a1c4fd",
      gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"
    },
    { 
      title: "Smart AI", 
      icon: "🧠", 
      desc: "Adaptive intelligence that learns your usage patterns",
      color: "#84fab0",
      gradient: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)"
    },
    { 
      title: "5G Ready", 
      title: "5G Ready", 
      icon: "📶", 
      desc: "Next-gen connectivity with ultra-low latency",
      color: "#a6c1ee",
      gradient: "linear-gradient(135deg, #a6c1ee 0%, #fbc2eb 100%)"
    },
    { 
      title: "Holographic", 
      icon: "👁️", 
      desc: "True 3D display without glasses",
      color: "#ff9a9e",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)"
    },
    { 
      title: "Unlimited", 
      icon: "∞", 
      desc: "Cloud storage with unlimited capacity",
      color: "#a18cd1",
      gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)"
    }
  ];

  useGSAP(() => {
    // Section title animation
    gsap.from(".section-title", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.2)"
    });

    // Features container animation
    gsap.from(featuresRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      delay: 0.3
    });

    // Individual feature animations
    const features = gsap.utils.toArray(".feature-item");
    
    features.forEach((feature, i) => {
      const delay = i * 0.15;
      
      gsap.from(feature, {
        x: i % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: feature,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Continuous floating animation
      gsap.to(feature, {
        y: 10,
        duration: 2 + Math.random() * 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: delay + 0.5
      });
    });

    // Icon animations
    gsap.from(".feature-icon", {
      scale: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "elastic.out(1, 0.5)",
      scrollTrigger: {
        trigger: featuresRef.current,
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });

  }, []);

  return (
    <section ref={containerRef} className="features-section">
      <h2 className="section-title">Key <span>Features</span></h2>
      
      <div ref={featuresRef} className="features-grid">
        {features.map((feature, index) => (
          <motion.div 
            key={index}
            className="feature-item"
            aria-labelledby={`feature-title-${index}`}
            whileHover={{ 
              y: -10,
              boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div 
              className="feature-icon"
              style={{
                background: feature.gradient,
                boxShadow: `0 10px 20px ${feature.color}50`
              }}
            >
              {feature.icon}
            </div>
            <h3 id={`feature-title-${index}`}>{feature.title}</h3>
            <p>{feature.desc}</p>
            
            {/* Animated underline */}
            <div className="feature-underline"></div>
            
            {/* Floating particles */}
            <div className="feature-particles">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i} 
                  className="particle" 
                  style={{
                    background: feature.color,
                    left: `${Math.random() * 80 + 10}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                ></div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;