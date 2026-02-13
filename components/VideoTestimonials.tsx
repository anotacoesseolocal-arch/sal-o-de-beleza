
import React from 'react';
import { VIDEO_TESTIMONIALS } from '../constants';

const VideoTestimonials: React.FC = () => {
  // Limit to exactly 4 videos as requested
  const displayVideos = VIDEO_TESTIMONIALS.slice(0, 4);

  return (
    <section className="py-24 bg-dark text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4">
            Histórias de <span className="text-primary">Sucesso</span>
          </h2>
          <p className="text-xl text-neutral opacity-60">Veja o brilho nos olhos de quem já passou pelas mãos dos nossos especialistas.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayVideos.map((video) => (
            <div key={video.id} className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 transition-all hover:bg-white/10">
              <div className="relative aspect-[9/16] md:aspect-video lg:aspect-[9/16]">
                <img src={video.thumbnail} alt={video.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform shadow-lg">
                    <span className="ml-1">▶</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-2xl text-xs">
                  <p className="font-bold text-sm">{video.name}</p>
                  <p className="text-primary text-[10px] uppercase font-bold">{video.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
