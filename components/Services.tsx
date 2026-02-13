
import React from 'react';
import { SERVICES } from '../constants';
import Button from './Button';

interface ServicesProps {
  onOpenModal: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenModal }) => {
  return (
    <section id="serviços" className="py-24 bg-neutral">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat">
            Nossos <span className="text-primary">Serviços Premium</span>
          </h2>
          <p className="text-xl text-dark/70 max-w-2xl mx-auto">
            Combinamos técnicas de ponta com produtos exclusivos para realçar sua beleza natural.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-8 rounded-[40px] shadow-lg hover:shadow-2xl transition-all group flex flex-col"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-500 w-20 h-20 rounded-3xl bg-neutral flex items-center justify-center">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-dark">{service.name}</h3>
              <p className="text-dark/70 mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-neutral mt-auto">
                <div className="flex flex-col">
                  <span className="text-xs text-dark/40 font-bold uppercase tracking-wider">A partir de</span>
                  <span className="text-2xl font-black text-primary">{service.price}</span>
                </div>
                <Button variant="outline" className="px-6 py-2" onClick={onOpenModal}>
                  Agendar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
