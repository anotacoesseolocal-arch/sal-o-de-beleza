
import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4">
            Dúvidas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-xl text-dark/60">Tudo o que você precisa saber sobre nossa experiência.</p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <div 
              key={i} 
              className={`border-2 rounded-[30px] transition-all duration-300 ${openIndex === i ? 'border-primary bg-primary/5' : 'border-neutral bg-white'}`}
            >
              <button 
                className="w-full p-6 md:p-8 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-xl font-bold text-dark">{item.question}</span>
                <span className={`text-2xl transition-transform duration-300 ${openIndex === i ? 'rotate-45 text-primary' : 'text-dark/20'}`}>
                  +
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96 pb-8 px-8' : 'max-h-0'}`}>
                <p className="text-lg text-dark/70 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
