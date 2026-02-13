
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CLIENT_PHOTOS } from '../constants';

const ClientCarousel: React.FC = () => {
  const [page, setPage] = useState(0);
  const totalPages = 2;

  const next = () => setPage((prev) => (prev + 1) % totalPages);
  const prev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-montserrat">
              Nossas <span className="text-primary">Clientes</span>
            </h2>
            <p className="text-dark/60 mt-4 text-xl">O padrão de excelência que você merece em cada detalhe.</p>
          </motion.div>
          
          <div className="flex gap-4">
            <button onClick={prev} className="w-14 h-14 rounded-full border-2 border-neutral flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300">
              <span className="text-xl">←</span>
            </button>
            <button onClick={next} className="w-14 h-14 rounded-full border-2 border-neutral flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all duration-300">
              <span className="text-xl">→</span>
            </button>
          </div>
        </div>
        
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={page}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {CLIENT_PHOTOS.slice(page * 3, (page * 3) + 3).map((img, i) => (
                <motion.div 
                  key={`${page}-${i}`}
                  whileHover={{ y: -10 }}
                  className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl group relative bg-neutral/20"
                >
                  <img 
                    src={img} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    alt={`Cliente ${i + 1}`}
                    onError={(e) => {
                      // Fallback case image is not found (like profissional.png not uploaded yet)
                      (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&h=1100&fit=crop`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white font-bold text-lg italic">Resultados reais de nossas clientes</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ClientCarousel;
