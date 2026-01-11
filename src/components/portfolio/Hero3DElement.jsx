import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// CSS-based 3D element that mimics the React Three Fiber look
// without the heavy dependency
export default function Hero3DElement() {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  
  const springConfig = { stiffness: 50, damping: 20 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x, y });
      rotateX.set((y - 0.5) * 30);
      rotateY.set((x - 0.5) * -30);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rotateX, rotateY]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center perspective-1000">
      <motion.div
        className="relative"
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Main Geometric Shape - Icosahedron-like */}
        <motion.div
          className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96"
          animate={{ 
            rotateZ: [0, 360],
            rotateY: [0, 180, 360],
          }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: 'linear' 
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Glass Core */}
          <div 
            className="absolute inset-8 sm:inset-12 lg:inset-16 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.2))',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: `
                0 0 60px rgba(99, 102, 241, 0.3),
                inset 0 0 60px rgba(168, 85, 247, 0.1)
              `,
              transform: 'translateZ(40px)',
            }}
          />

          {/* Floating Ring 1 */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotateX: [0, 360], rotateZ: [0, -180] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div 
              className="absolute inset-4 sm:inset-6 lg:inset-8 rounded-full border-2 border-indigo-500/30"
              style={{ 
                transform: 'rotateX(70deg)',
                boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)'
              }}
            />
          </motion.div>

          {/* Floating Ring 2 */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotateY: [0, 360], rotateX: [0, 180] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div 
              className="absolute inset-2 sm:inset-4 lg:inset-6 rounded-full border border-purple-500/20"
              style={{ 
                transform: 'rotateY(60deg)',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
              }}
            />
          </motion.div>

          {/* Floating Ring 3 */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotateZ: [0, -360] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div 
              className="absolute inset-0 rounded-full border border-pink-500/15"
              style={{ 
                transform: 'rotateX(45deg) rotateY(45deg)',
                boxShadow: '0 0 25px rgba(236, 72, 153, 0.2)'
              }}
            />
          </motion.div>

          {/* Glowing Orbs */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 sm:w-4 sm:h-4 rounded-full"
              style={{
                background: i % 2 === 0 
                  ? 'radial-gradient(circle, #6366f1, transparent)' 
                  : 'radial-gradient(circle, #a855f7, transparent)',
                boxShadow: i % 2 === 0 
                  ? '0 0 20px #6366f1' 
                  : '0 0 20px #a855f7',
                left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 6)}%`,
                top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 6)}%`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>

        {/* Glow Effect */}
        <div 
          className="absolute inset-0 -z-10 blur-3xl opacity-60"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
              rgba(99, 102, 241, 0.4) 0%, 
              rgba(168, 85, 247, 0.2) 40%, 
              transparent 70%)`,
          }}
        />
      </motion.div>
    </div>
  );
}