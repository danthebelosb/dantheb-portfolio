import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Arkitekt Studio',
    category: 'Website',
    description: 'Estúdio de arquitetura criando espaços contemplativos onde luz, material e vazio convergem.',
    tags: ['React', 'Design', 'Arquitetura'],
    gradient: 'from-indigo-600 via-purple-600 to-indigo-600',
    size: 'large',
    link: 'https://arkitektstudio.base44.app',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69615c87e1941f994348654e/34f515e78_image.png',
  },
  {
    id: 2,
    title: 'Fintech Landing Page',
    category: 'Landing Page',
    description: 'Página de alta conversão para startup fintech.',
    tags: ['Next.js', 'Framer Motion'],
    gradient: 'from-emerald-600 via-teal-600 to-emerald-600',
    size: 'small',
    link: 'https://noirfinance.base44.app',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69615c87e1941f994348654e/537a82afc_image.png',
  },
  {
    id: 3,
    title: 'Nexus Analytics',
    category: 'Web App',
    description: 'Plataforma de inteligência de dados para retenção de clientes SaaS.',
    tags: ['React', 'Python (AI)', 'Data Viz'],
    gradient: 'from-orange-600 via-pink-600 to-orange-600',
    size: 'small',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69615c87e1941f994348654e/f3caedd89_image.png',
  },

];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative cursor-pointer ${
        project.size === 'large' ? 'md:col-span-2' : ''
      }`}
    >
      <div className="relative h-[300px] sm:h-[350px] lg:h-[400px] rounded-3xl overflow-hidden bg-white/[0.02] border border-white/[0.05]">
        {/* Project Image or Gradient Background */}
        {project.image ? (
          <>
            <img 
              src={project.image} 
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
          </>
        ) : (
          <>
            {/* Gradient Background (Placeholder) */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30 transition-opacity duration-500 group-hover:opacity-50`}
            />
            
            {/* Abstract Pattern */}
            <div className="absolute inset-0 opacity-20">
              <motion.div
                animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
                className="absolute inset-0"
              >
                <div className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full bg-white/20 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
              </motion.div>
            </div>

            {/* Grid Lines Overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }} />
            </div>
          </>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
          {/* Top - Category */}
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80">
              {project.category}
            </span>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="flex gap-2"
            >
              {project.link && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Bottom - Info */}
          <div>
            <motion.div
              initial={{ y: 20, opacity: 0.8 }}
              animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0.8 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 group-hover:text-white transition-colors">
                {project.title}
              </h3>
              <p className="text-white/60 text-sm sm:text-base mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded-md bg-white/5 text-white/50">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* View Case Button */}
            <AnimatePresence>
              {isHovered && (
                project.link ? (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 transition-colors"
                  >
                    Ver Site
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                ) : (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 transition-colors"
                  >
                    Ver Case
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                )
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Border Glow on Hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            boxShadow: 'inset 0 0 0 1px rgba(168, 85, 247, 0.5), 0 0 30px rgba(168, 85, 247, 0.2)',
          }}
        />
      </div>
    </motion.div>
  );
};

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="projetos" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16"
        >
          <div>
            <span className="text-sm text-indigo-400 tracking-widest uppercase mb-4 block">
              Projetos
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              Trabalhos{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                selecionados
              </span>
            </h2>
          </div>
          <motion.a
            href="#"
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Ver todos
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}