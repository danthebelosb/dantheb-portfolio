import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Mail, Linkedin, Github, Twitter, MapPin, Clock, MessageCircle } from 'lucide-react';

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/danthebelo/' },
  { name: 'WhatsApp', icon: MessageCircle, href: 'https://wa.me/5535999137202' },
  { name: 'Email', icon: Mail, href: 'mailto:contato@danthebelo.com' },
];

export default function FooterSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <footer id="contato" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-xl border border-white/[0.08] p-6 sm:p-10 lg:p-20 mb-20 overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-500/15 to-pink-500/15 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Disponível para novos projetos
              </motion.span>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] mb-6">
                Vamos criar algo{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  incrível
                </span>{' '}
                juntos?
              </h2>
              
              <p className="text-white/50 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
                Tem um projeto em mente? Estou sempre aberto para discutir novas oportunidades de trabalho, seja freelance ou posições remotas.
              </p>

              {/* Info */}
              <div className="flex flex-wrap gap-6 text-sm text-white/40">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Brasil (Remoto)
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  GMT-3
                </div>
              </div>
            </div>

            {/* Right - Email CTA */}
            <div className="flex flex-col items-center lg:items-end">
              <motion.a
                href="mailto:contato@danthebelo.com"
                className="group relative flex items-center gap-2 sm:gap-4 text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-8 hover:text-indigo-400 transition-colors break-all text-center lg:text-right"
                whileHover={{ x: 10 }}
              >
                <span className="break-all">contato@danthebelo.com</span>
                <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 flex-shrink-0" />
              </motion.a>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={i}
                      href={link.href}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-white/[0.05]"
        >
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Danthe Belo. Todos os direitos reservados.
          </p>
          <p className="text-white/30 text-sm">
            Designed & Coded by{' '}
            <span className="text-white/50 font-medium">Danthe Belo</span>
          </p>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 mt-8 text-sm text-white/40"
        >
          {['Início', 'Sobre', 'Serviços', 'Projetos', 'Contato'].map((item, i) => (
            <a 
              key={i}
              href={`#${item.toLowerCase()}`}
              className="hover:text-white/80 transition-colors"
            >
              {item}
            </a>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}