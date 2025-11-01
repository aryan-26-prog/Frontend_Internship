import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef();
  const titleRef = useRef();
  const subtitleRef = useRef();
  const exploreRef = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    // Title animation
    gsap.from(titleRef.current, {
      y: 80,
      opacity: 0,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)",
      delay: 0.3
    });
    
    // Subtitle animation
    gsap.from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.8,
      ease: "back.out(2)"
    });

    // Explore button animation
    gsap.from(exploreRef.current, {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 1.3,
      ease: "power2.out"
    });

    // Scroll animation
    gsap.to(heroRef.current, {
      opacity: 0,
      scale: 0.9,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  const handleExplore = () => {
    // Animate before navigation
    gsap.to(exploreRef.current, {
      scale: 0.9,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        // Scroll to products section
        const productsSection = document.querySelector('.product-showcase');
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <section ref={heroRef} className="hero-section">
      <div className="particles-container">
        {/* Particles will be added via CSS pseudo-elements */}
      </div>
      <div className="hero-content">
        <h1 ref={titleRef}>Next-Gen <span className="highlight">Tech</span></h1>
        <p ref={subtitleRef}>Experience the future today</p>
        <button 
          ref={exploreRef}
          className="hero-cta"
          onClick={handleExplore}
        >
          Explore Collection
          <div className="hover-effect"></div>
          <div className="sparkle-container">
            <div className="sparkle"></div>
            <div className="sparkle"></div>
            <div className="sparkle"></div>
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero;