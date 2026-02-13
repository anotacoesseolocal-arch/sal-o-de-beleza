
import React, { useState } from 'react';
import { TRANSFORMATIONS } from '../constants';
import Button from './Button';

const BeforeAfter: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const current = TRANSFORMATIONS[0];

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const relativeX = x - container.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / container.width) * 100));
    setSliderPos(percentage);
  };

  return (
    <section id="resultados" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full font-bold uppercase tracking-widest text-sm">
              Transformações Reais
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-montserrat">
              Veja a <span className="text-primary">Mágica</span> Acontecendo
            </h2>
            <p className="text-xl text-dark/70 leading-relaxed">
              Arraste o slider para comparar os resultados de nossos clientes. Cada transformação é única, personalizada através da nossa Consulta Digital.
            </p>
            
            <div className="p-6 bg-neutral rounded-3xl space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gradient-pink flex items-center justify-center text-white font-bold">CS</div>
                <div>
                  <h4 className="font-bold text-dark">{current.name}, {current.age} anos</h4>
                  <p className="text-sm text-dark/60">{current.service}</p>
                </div>
                <div className="ml-auto flex text-gold">
                  {[...Array(current.rating)].map((_, i) => <span key={i}>★</span>)}
                </div>
              </div>
              <p className="italic text-dark/80">"{current.description}"</p>
            </div>
            
            <Button variant="primary" className="w-full sm:w-auto px-10">
              Agendar Meu Serviço
            </Button>
          </div>

          <div className="lg:w-1/2 relative group">
            <div 
              className="relative w-full aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl cursor-col-resize select-none"
              onMouseMove={handleMove}
              onTouchMove={handleMove}
            >
              {/* After Image */}
              <img src={current.after} alt="Depois" className="absolute inset-0 w-full h-full object-cover" />
              
              {/* Before Image with Clip */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img src={current.before} alt="Antes" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute top-10 left-10 bg-black/50 text-white px-6 py-2 rounded-full font-bold backdrop-blur-md">
                  ANTES
                </div>
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white shadow-xl flex items-center justify-center"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-10 h-10 rounded-full bg-white shadow-2xl flex items-center justify-center text-primary font-black">
                  ↔
                </div>
              </div>
              
              <div className="absolute top-10 right-10 bg-primary text-white px-6 py-2 rounded-full font-bold shadow-lg">
                DEPOIS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
