import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ExternalLink } from 'lucide-react';

const AnimatedText = ({ text, className, delay = 0 }) => {
  const words = text.split(' ');
  
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.08,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

const GlowButton = ({ children, primary, href }) => {
  const buttonRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  };

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      className={`
        relative group px-8 py-4 rounded-2xl font-medium text-base overflow-hidden
        transition-all duration-300 flex items-center gap-2
        ${primary 
          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25' 
          : 'bg-white/5 backdrop-blur-sm border border-white/10 text-white/90 hover:bg-white/10'
        }
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {primary && (
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(120px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.15), transparent)`,
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
      {primary && <ExternalLink className="w-4 h-4 relative z-10" />}
    </motion.a>
  );
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-12 pt-16 lg:pt-0">
      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center py-8 lg:py-0">
        {/* Text Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-white/70">Disponível para projetos</span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
            <AnimatedText text="Transformando ideias em" delay={0.3} />
            <br />
            <motion.span
              className="inline-block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.span
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-[length:200%_auto] bg-clip-text text-transparent"
              >
                Experiências Digitais
              </motion.span>
            </motion.span>
            <br />
            <AnimatedText text="de alta performance." delay={1} />
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="text-lg sm:text-xl text-white/50 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            Creative Frontend Developer especializado em criar interfaces 
            que unem <span className="text-white/80">design impactante</span> com{' '}
            <span className="text-white/80">código limpo</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <GlowButton primary href="https://wa.me/5535999137202">Vamos conversar</GlowButton>
            <GlowButton href="#projetos">Ver Projetos</GlowButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="flex gap-12 mt-16 justify-center lg:justify-start"
          >
            {[
              { value: '2+', label: 'Anos de Experiência' },
              { value: '15+', label: 'Projetos Entregues' },
              { value: '100%', label: 'Satisfação' },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/40 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="order-1 lg:order-2 h-[450px] sm:h-[550px] lg:h-[650px] relative flex items-end justify-center overflow-visible"
        >
          {/* Glow Effect Behind Image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-br from-indigo-500/40 via-purple-500/40 to-pink-500/30 blur-[80px]"
            />
          </div>

          {/* Main Hero Image */}
          <motion.div
            className="relative z-10 w-full h-full flex items-end justify-center"
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69615c87e1941f994348654e/07f2947f4_Gemini_Generated_Image_xym5ixxym5ixxym51.png"
              alt="Danthe Belo - Creative Frontend Developer"
              className="h-[120%] w-auto object-contain object-bottom drop-shadow-2xl"
            />
            
            {/* Accent Glow on Image */}
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-[15%] right-[10%] lg:right-[15%]"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="px-4 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 text-sm font-medium">
              <span className="text-indigo-400">React</span>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-[25%] left-[2%] sm:left-[5%] lg:left-[10%] z-20"
            animate={{
              y: [0, 15, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <div className="px-4 py-2 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 text-sm font-medium shadow-lg">
              <span className="text-purple-400">Design</span>
            </div>
          </motion.div>

          <motion.div
            className="absolute top-[30%] left-[8%]"
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 blur-sm" />
          </motion.div>

          <motion.div
            className="absolute top-[50%] right-[5%]"
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 blur-sm" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}