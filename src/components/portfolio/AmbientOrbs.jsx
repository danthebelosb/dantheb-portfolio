import React from 'react';
import { motion } from 'framer-motion';

export default function AmbientOrbs() {
  const orbs = [
    { 
      color: 'from-indigo-500/20 to-purple-500/20', 
      size: 'w-[600px] h-[600px]',
      position: 'top-[-200px] left-[-200px]',
      duration: 25
    },
    { 
      color: 'from-purple-500/15 to-pink-500/15', 
      size: 'w-[500px] h-[500px]',
      position: 'top-[40%] right-[-150px]',
      duration: 30
    },
    { 
      color: 'from-indigo-600/20 to-blue-500/20', 
      size: 'w-[400px] h-[400px]',
      position: 'bottom-[10%] left-[10%]',
      duration: 20
    },
    { 
      color: 'from-violet-500/15 to-indigo-500/15', 
      size: 'w-[350px] h-[350px]',
      position: 'top-[60%] left-[40%]',
      duration: 35
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className={`absolute ${orb.size} ${orb.position} bg-gradient-radial ${orb.color} rounded-full blur-[100px]`}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 60, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}