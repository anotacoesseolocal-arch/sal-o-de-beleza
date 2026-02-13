
import React from 'react';
import { INSTAGRAM_POSTS } from '../constants';

const InstagramFeed: React.FC = () => {
  return (
    <section className="py-20 bg-neutral">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-dark/20"></span>
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Siga no Instagram</span>
            <span className="w-10 h-[1px] bg-dark/20"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat">@rv.studiodebeleza</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {INSTAGRAM_POSTS.map((post, i) => (
            <a 
              key={i} 
              href="https://www.instagram.com/rv.studiodebeleza/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md"
            >
              <img src={post} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-3xl">❤️</span>
              </div>
            </a>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a 
            href="https://www.instagram.com/rv.studiodebeleza/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 bg-white border border-neutral rounded-full font-bold text-dark hover:bg-neutral transition-all"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" className="w-5 h-5" alt="Instagram" />
            Ver Perfil Completo
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
