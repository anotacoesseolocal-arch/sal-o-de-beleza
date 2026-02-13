
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import ClientCarousel from './components/ClientCarousel';
import DigitalConsultation from './components/DigitalConsultation';
import VideoTestimonials from './components/VideoTestimonials';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import InstagramFeed from './components/InstagramFeed';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Button from './components/Button';
import AnimatedSection from './components/AnimatedSection';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Solicitação enviada! Entraremos em contato em instantes.');
    }, 1500);
  };

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'servicos':
        return (
          <div className="pt-24 min-h-screen">
            <Services onOpenModal={() => setIsModalOpen(true)} />
            <FAQ />
          </div>
        );
      case 'resultados':
        return (
          <div className="pt-24 min-h-screen">
            <BeforeAfter />
            <ClientCarousel />
            <VideoTestimonials />
          </div>
        );
      case 'sobre':
        return (
          <div className="pt-24 min-h-screen">
            <DigitalConsultation />
            <div className="container mx-auto px-4 py-20 text-center">
               <h2 className="text-4xl font-bold mb-8">Nossa Missão</h2>
               <p className="text-xl max-w-3xl mx-auto text-dark/60 leading-relaxed">
                 Desde o início, nosso foco é oferecer mais do que um serviço de beleza. Queremos proporcionar uma experiência de auto-amor, onde cada mulher se sinta acolhida e saia do salão com a confiança renovada.
               </p>
            </div>
          </div>
        );
      case 'avaliacoes':
        return (
          <div className="pt-24 min-h-screen">
            <VideoTestimonials />
            <section className="py-24 bg-white">
              <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-neutral p-8 rounded-3xl shadow-md border border-neutral hover:border-primary transition-all">
                      <div className="flex text-gold mb-4">★★★★★</div>
                      <p className="italic text-dark/70 mb-6">"Simplesmente a melhor experiência que já tive em um salão de beleza."</p>
                      <div className="flex items-center gap-4">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-12 h-12 rounded-full" alt="User" />
                        <h4 className="font-bold">Cliente Satisfeita</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );
      case 'contato':
        return (
          <div className="pt-32 pb-24 min-h-screen">
            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12">
               <div>
                  <h1 className="text-5xl font-bold mb-8">Fale Conosco</h1>
                  <p className="text-xl text-dark/60 mb-8 leading-relaxed">Estamos localizados no coração da cidade para sua total conveniência.</p>
                  <ul className="space-y-6 text-lg">
                    <li className="flex items-center gap-4"><span className="text-2xl">📍</span> Av. Paulista, 1000 - São Paulo, SP</li>
                    <li className="flex items-center gap-4"><span className="text-2xl">📞</span> (11) 99999-9999</li>
                    <li className="flex items-center gap-4"><span className="text-2xl">✉️</span> contato@beautystudio.com</li>
                  </ul>
               </div>
               <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-neutral">
                 <form onSubmit={handleQuickSubmit} className="space-y-6">
                    <input className="w-full bg-neutral p-5 rounded-2xl outline-none" placeholder="Seu Nome" />
                    <input className="w-full bg-neutral p-5 rounded-2xl outline-none" placeholder="Seu WhatsApp" />
                    <textarea className="w-full bg-neutral p-5 rounded-2xl outline-none h-32" placeholder="Como podemos ajudar?"></textarea>
                    <Button type="submit" variant="primary" className="w-full h-16">Enviar Mensagem</Button>
                 </form>
               </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Hero onOpenModal={() => setIsModalOpen(true)} />
            
            <AnimatedSection id="agendamento-direto" className="py-20 bg-white relative z-20 -mt-10">
              <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto bg-white rounded-[40px] shadow-2xl border border-neutral overflow-hidden grid lg:grid-cols-5">
                  <div className="lg:col-span-2 gradient-pink p-10 md:p-12 text-white flex flex-col justify-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-6">Agende seu Horário</h2>
                    <p className="text-lg opacity-90 mb-8">
                      Preencha os dados ao lado e nossa equipe entrará em contato em menos de 15 minutos para confirmar sua sessão.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                        <span>Prioridade no atendimento</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                        <span>Avaliação capilar gratuita</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-3 p-10 md:p-12">
                    <form onSubmit={handleQuickSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-dark/40 uppercase tracking-widest">Seu Nome</label>
                          <input required className="w-full bg-neutral border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Ex: Maria Silva" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-dark/40 uppercase tracking-widest">WhatsApp</label>
                          <input required className="w-full bg-neutral border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20" placeholder="(00) 00000-0000" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-dark/40 uppercase tracking-widest">Qual serviço você deseja?</label>
                        <select required className="w-full bg-neutral border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                          <option value="">Selecione uma opção</option>
                          <option>Corte e Transformação</option>
                          <option>Coloração / Luzes</option>
                          <option>Tratamento de Hidratação</option>
                          <option>Maquiagem Profissional</option>
                          <option>Outros</option>
                        </select>
                      </div>
                      <Button type="submit" variant="primary" className="w-full h-16 text-xl">
                        {isSubmitting ? 'Enviando...' : 'Quero Garantir Minha Vaga'}
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <ClientCarousel />
            </AnimatedSection>
            
            <AnimatedSection>
              <DigitalConsultation />
            </AnimatedSection>
            
            <AnimatedSection>
              <VideoTestimonials />
            </AnimatedSection>
            
            <AnimatedSection>
              <BeforeAfter />
            </AnimatedSection>
            
            <AnimatedSection>
              <Services onOpenModal={() => setIsModalOpen(true)} />
            </AnimatedSection>

            <AnimatedSection id="avaliacoes">
              <div className="container mx-auto px-4 py-24">
                 <div className="text-center mb-16">
                   <h2 className="text-4xl md:text-5xl font-bold font-montserrat mb-4">
                     O que dizem nossas <span className="text-primary">Clientes</span>
                   </h2>
                 </div>
                 <div className="grid md:grid-cols-3 gap-8">
                   {[
                     { name: 'Juliana Costa', role: 'Executiva', text: 'Nunca imaginei que uma consulta digital pudesse fazer tanta diferença. Chegou no salão e foi tudo perfeito. Sou cliente para vida!', img: 'https://picsum.photos/seed/p1/100/100' },
                     { name: 'Marina Silva', role: 'Arquiteta', text: 'Meu cabelo nunca esteve tão brilhante! A consulta digital foi incrível, a equipe entendeu exatamente o que eu queria.', img: 'https://picsum.photos/seed/p2/100/100' },
                     { name: 'Beatriz Oliveira', role: 'Médica', text: 'Experiência de spa em um salão. O atendimento é excepcional e os produtos são de altíssima qualidade.', img: 'https://picsum.photos/seed/p3/100/100' },
                   ].map((t, i) => (
                     <div key={i} className="bg-neutral p-8 rounded-[40px] text-center space-y-4 hover:-translate-y-2 transition-transform shadow-md border border-neutral">
                       <div className="w-24 h-24 rounded-full border-4 border-primary/20 p-1 mx-auto overflow-hidden">
                         <img src={t.img} alt={t.name} className="w-full h-full rounded-full object-cover" />
                       </div>
                       <div className="text-gold">★★★★★</div>
                       <p className="italic text-dark/70">"{t.text}"</p>
                       <div>
                         <h4 className="font-bold text-dark">{t.name}</h4>
                         <p className="text-sm text-dark/40">{t.role}</p>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <InstagramFeed />
            </AnimatedSection>

            <AnimatedSection className="py-24 relative overflow-hidden">
              <div className="absolute inset-0 gradient-pink opacity-90 z-0"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1920')] bg-cover bg-fixed opacity-10 mix-blend-overlay"></div>
              
              <div className="container mx-auto px-4 relative z-10 text-center text-white space-y-8">
                <h2 className="text-5xl md:text-7xl font-bold font-montserrat leading-tight">Sua Transformação Começa Agora</h2>
                <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
                  Não espere mais. Faça sua Consulta Digital Gratuita hoje mesmo e descubra seu novo eu.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="px-12 py-5 bg-white text-primary rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl"
                  >
                    Agendar Agora
                  </button>
                </div>
                <p className="text-sm font-bold tracking-widest uppercase opacity-70">
                  Vagas limitadas a 5 agendamentos por dia
                </p>
              </div>
            </AnimatedSection>

            <FAQ />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-opensans">
      <Header onOpenModal={() => setIsModalOpen(true)} currentPage={currentPage} onNavigate={navigate} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Sticky Floating CTA */}
      <div 
        className={`fixed bottom-8 right-8 z-[90] transition-all duration-500 transform ${showStickyCTA && !isModalOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <button 
          onClick={() => setIsModalOpen(true)}
          className="gradient-pink text-white px-8 py-4 rounded-full font-bold shadow-2xl animate-pulse-custom flex items-center gap-3 hover:scale-105 transition-all"
        >
          <span className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center">📋</span>
          Agendar Agora - Consulta Grátis
        </button>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default App;
