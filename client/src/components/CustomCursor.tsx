import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState<'default' | 'button' | 'card' | 'text'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    };

    if (checkTouch()) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Attach listeners to interactive elements
    const handleElementHover = () => {
      const interactiveElements = document.querySelectorAll('button, a, input, textarea, select, [data-cursor]');
      
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          const customType = el.getAttribute('data-cursor');
          const customText = el.getAttribute('data-cursor-text') || '';
          
          if (customType === 'card') {
            setCursorVariant('card');
            setCursorText(customText || 'VIEW');
          } else if (customType === 'text') {
            setCursorVariant('text');
            setCursorText(customText);
          } else {
            setCursorVariant('button');
            setCursorText('');
          }
        });

        el.addEventListener('mouseleave', () => {
          setCursorVariant('default');
          setCursorText('');
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const observer = new MutationObserver(handleElementHover);
    observer.observe(document.body, { childList: true, subtree: true });
    handleElementHover();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      height: 32,
      width: 32,
      backgroundColor: 'rgba(139, 92, 246, 0.08)',
      borderColor: 'rgba(168, 85, 247, 0.6)',
      transition: { type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }
    },
    button: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      backgroundColor: 'rgba(6, 182, 212, 0.15)',
      borderColor: 'rgba(6, 182, 212, 0.9)',
      boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)',
      transition: { type: 'spring', damping: 20, stiffness: 350, mass: 0.4 }
    },
    card: {
      x: mousePosition.x - 36,
      y: mousePosition.y - 36,
      height: 72,
      width: 72,
      backgroundColor: 'rgba(139, 92, 246, 0.35)',
      borderColor: 'rgba(192, 132, 252, 0.9)',
      boxShadow: '0 0 25px rgba(139, 92, 246, 0.6)',
      transition: { type: 'spring', damping: 18, stiffness: 280, mass: 0.6 }
    },
    text: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      height: 40,
      width: 40,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderColor: 'rgba(255, 255, 255, 0.8)',
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Ring */}
      <motion.div
        className="rounded-full border flex items-center justify-center text-[10px] font-bold text-white tracking-widest backdrop-blur-[2px]"
        variants={variants}
        animate={cursorVariant}
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="uppercase font-mono text-[9px] text-purple-200"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Center glowing dot */}
      <motion.div
        className="fixed h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          opacity: cursorVariant === 'card' ? 0.3 : 1
        }}
        transition={{ type: 'spring', damping: 40, stiffness: 600, mass: 0.1 }}
      />
    </div>
  );
};
