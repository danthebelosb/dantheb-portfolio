import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, LayoutDashboard, PenTool, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Rocket,
    title: 'Landing Pages',
    subtitle: 'Alta Conversão',
    description: 'Páginas otimizadas para converter visitantes em clientes. Design persuasivo com foco em resultados mensuráveis.',
    features: ['Otimização SEO', 'Performance A+', 'Design Responsivo', 'CTA Estratégicos'],
    gradient: 'from-indigo-500 to-blue-500',
    delay: 0.1,
  },
  {
    icon: LayoutDashboard,
    title: 'Aplicações Web',
    subtitle: 'Dashboards & SaaS',
    description: 'Sistemas complexos com interfaces intuitivas. Da autenticação aos relatórios, tudo com UX impecável.',
    features: ['React Ecosystem', 'APIs RESTful', 'Real-time Data', 'Scalable Code'],
    gradient: 'from-purple-500 to-pink-500',
    delay: 0.2,
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    subtitle: 'Design & Prototipagem',
    description: 'Do conceito ao pixel final. Pesquisa de usuário, wireframes, protótipos interativos e design systems.',
    features: ['Design Systems', 'User Research', 'Protótipos Hi-Fi', 'Handoff Perfeito'],
    gradient: 'from-pink-500 to-orange-500',
    delay: 0.3,
  },
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: service.delay, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative"
    >
      <div className="relative h-full rounded-3xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-8 overflow-hidden transition-all duration-500 hover:bg-white/[0.04] hover:border-purple-500/30 hover:shadow-[0_0_60px_-15px_rgba(168,85,247,0.3)]">
        {/* Hover Glow */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${service.gradient} blur-3xl`} style={{ opacity: 0.05 }} />
        
        {/* Top Section */}
        <div className="relative z-10">
          {/* Icon */}
          <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 transition-transform duration-500 group-hover:scale-110`}>
            <Icon className="w-7 h-7 text-white" />
          </div>

          {/* Title */}
          <div className="mb-4">
            <span className="text-white/40 text-sm tracking-wide">{service.subtitle}</span>
            <h3 className="text-2xl font-bold mt-1 group-hover:text-white transition-colors">
              {service.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-white/50 leading-relaxed mb-8">
            {service.description}
          </p>

          {/* Features */}
          <div className="space-y-3 mb-8">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            className="flex items-center gap-2 text-sm font-medium text-white/70 group-hover:text-white transition-colors"
            whileHover={{ x: 5 }}
          >
            Saiba mais
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Decorative Number */}
        <div className="absolute -bottom-8 -right-4 text-[120px] font-bold text-white/[0.02] select-none">
          0{index + 1}
        </div>
      </div>
    </motion.div>
  );
};

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="servicos" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm text-purple-400 tracking-widest uppercase mb-4 block">
            Serviços
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Como posso{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ajudar
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Soluções sob medida para transformar sua presença digital em resultados concretos.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-white/40 mb-4">Tem um projeto diferente em mente?</p>
          <a 
            href="#contato"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
          >
            Vamos conversar
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}