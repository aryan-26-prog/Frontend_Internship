import React from 'react';
import { TypeAnimation } from 'react-type-animation';

export default function TypingText() {
  return (
    <TypeAnimation
      sequence={[
        'Welcome to my awesome SPA 💻',
        2000,
        'Built with React + Framer Motion 🔥',
        2000,
        'Styled with CSS Magic ✨',
        2000
      ]}
      wrapper="span"
      speed={50}
      style={{ fontSize: '24px', display: 'inline-block', color: '#fff' }}
      repeat={Infinity}
    />
  );
}
