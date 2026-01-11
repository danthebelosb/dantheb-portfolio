import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { Code2, Palette, Sparkles, Zap } from 'lucide-react';

const MagneticTiltCard = ({ children, className }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), { stiffness: 150, damping: 20 });
  const spotlightX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), { stiffness: 150, damping: 20 });
  const spotlightY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: isHovered ? 0.15 : 0,
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.8), transparent 50%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
};

const TechMarquee = () => {
  const techs = [
    { name: 'React', color: '#61DAFB' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Tailwind', color: '#06B6D4' },
    { name: 'Figma', color: '#F24E1E' },
    { name: 'Next.js', color: '#ffffff' },
    { name: 'SQL', color: '#4479A1' },
    { name: 'Git', color: '#F05032' },
    { name: 'Framer', color: '#0055FF' },
  ];

  const duplicatedTechs = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex gap-6"
        animate={{ x: [0, -50 * techs.length] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicatedTechs.map((tech, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 whitespace-nowrap"
          >
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: tech.color }}
            />
            <span className="text-sm text-white/70">{tech.name}</span>
          </div>
        ))}
      </motion.div>
      
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
    </div>
  );
};

const BentoCard = ({ children, className, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={`rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="sobre" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-sm text-indigo-400 tracking-widest uppercase mb-4 block">
            Sobre Mim
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Código + Design
            <span className="text-white/30"> = </span>
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Magia
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Photo Card - Large */}
          <BentoCard className="md:col-span-1 lg:row-span-2 p-0 overflow-hidden" delay={0.1}>
            <MagneticTiltCard className="h-full">
              <div className="relative h-full min-h-[400px] lg:min-h-full">
                {/* Profile Photo */}
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69615c87e1941f994348654e/d7eef86b9_1756383873311.png"
                  alt="Danthe Belo"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Gradient Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Name Badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                    <h3 className="text-2xl font-bold text-white mb-1">Danthe Belo</h3>
                    <p className="text-white/60 text-sm">Creative Frontend Developer</p>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-6 right-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center"
                  >
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                  </motion.div>
                </div>
              </div>
            </MagneticTiltCard>
          </BentoCard>

          {/* Bio Card */}
          <BentoCard className="md:col-span-1 lg:col-span-2 p-8" delay={0.2}>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20">
                <Code2 className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">A Jornada</h3>
                <p className="text-white/50 leading-relaxed">
                  Estudante de <span className="text-white/80">Ciência da Computação</span> com 
                  background sólido em <span className="text-white/80">Design Gráfico</span>. 
                  Minha missão é unir o melhor dos dois mundos: código limpo e performático com 
                  interfaces visualmente impactantes que convertem.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Problem Solver', 'Pixel Perfect', 'Performance First', 'Clean Code'].map((tag, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Stack Card */}
          <BentoCard className="md:col-span-2 lg:col-span-2 p-6" delay={0.3}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold">Tech Stack</h3>
            </div>
            <TechMarquee />
          </BentoCard>

          {/* Philosophy Card */}
          <BentoCard className="p-6" delay={0.4}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 border border-pink-500/20">
                <Palette className="w-5 h-5 text-pink-400" />
              </div>
              <h3 className="text-lg font-semibold">Filosofia</h3>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              "Design não é apenas como algo parece. Design é como algo{' '}
              <span className="text-white/80 font-medium">funciona</span>."
            </p>
            <p className="text-white/30 text-xs mt-3">— Steve Jobs</p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}