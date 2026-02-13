
import React from 'react';
import Button from './Button';

interface HeroProps {
  onOpenModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark">
      {/* Background Image - Gorgeous Woman with long hair */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1920&auto=format&fit=crop" 
          alt="Woman with beautiful salon hair" 
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white space-y-8 animate-slideUp">
          <div className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary rounded-full font-bold uppercase tracking-widest text-sm">
            ✨ O Salão Nº 1 em Transformações
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-montserrat leading-tight">
            Sua Melhor Versão <br/>
            <span className="text-primary italic">Apenas Começou</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral font-opensans leading-relaxed max-w-xl">
            Sinta o poder de um visual que reflete sua essência. Especialistas em cabelos longos e transformações que elevam sua autoestima.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" className="text-lg h-16 w-full sm:w-auto" onClick={() => document.getElementById('agendamento-direto')?.scrollIntoView({behavior: 'smooth'})}>
              Agendar Minha Transformação
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg h-16 w-full sm:w-auto" onClick={() => document.getElementById('serviços')?.scrollIntoView({behavior: 'smooth'})}>
              Conhecer Serviços
            </Button>
          </div>
          
          <div className="flex items-center gap-6 pt-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <img key={i} className="w-12 h-12 rounded-full border-2 border-white" src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="User" />
              ))}
            </div>
            <p className="text-sm font-semibold">
              <span className="text-gold">+1.200</span> mulheres transformadas este mês
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
