
import React from 'react';
import Button from './Button';
import { BOOKING_STEPS } from '../constants';
import { motion } from 'framer-motion';

const DigitalConsultation: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-neutral overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-montserrat text-dark"
          >
            Como funciona o nosso <span className="text-primary">Agendamento</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-dark opacity-70 max-w-2xl mx-auto"
          >
            Criamos um processo fluido e exclusivo para garantir que sua experiência no estúdio seja perfeita do início ao fim.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Arrow connection lines (Desktop) */}
          <div className="hidden md:block absolute top-1/3 left-1/4 w-1/2 h-0.5 border-t-2 border-dashed border-primary/30 -z-10"></div>
          
          {BOOKING_STEPS.map((step, i) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white p-8 rounded-[40px] shadow-xl hover:shadow-2xl transition-all group hover:-translate-y-4 relative z-10 border border-white"
            >
              <div className="w-16 h-16 rounded-2xl gradient-pink flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:rotate-6 transition-transform">
                {step.icon}
              </div>
              <div className="absolute top-8 right-8 text-6xl font-black text-neutral select-none opacity-30 group-hover:text-primary/10 transition-colors">
                {step.id}
              </div>
              <h3 className="text-xl font-bold mb-4 text-dark font-montserrat">{step.title}</h3>
              <p className="text-dark/60 leading-relaxed text-sm">
                {step.desc}
              </p>
              <div className="mt-6 text-primary font-bold text-xs flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                Saiba Mais <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Button variant="primary" className="px-12 py-5 text-xl shadow-2xl hover:scale-110" onClick={() => document.getElementById('agendamento-direto')?.scrollIntoView({behavior: 'smooth'})}>
            Agendar Agora
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default DigitalConsultation;
