
import React, { useState, useEffect } from 'react';
import Button from './Button';

interface HeaderProps {
  onOpenModal: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', value: 'home' },
    { label: 'Serviços', value: 'servicos' },
    { label: 'Resultados', value: 'resultados' },
    { label: 'Sobre', value: 'sobre' },
    { label: 'Avaliações', value: 'avaliacoes' },
    { label: 'Contato', value: 'contato' }
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled || currentPage !== 'home' ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2">
          <span className={`text-2xl font-bold font-montserrat ${isScrolled || currentPage !== 'home' ? 'text-primary' : 'text-white'}`}>
            BEAUTY<span className="text-gold">STUDIO</span>
          </span>
        </button>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 font-semibold">
          {menuItems.map((item) => (
            <button 
              key={item.value} 
              onClick={() => onNavigate(item.value)}
              className={`hover:text-primary transition-colors text-sm uppercase tracking-widest ${currentPage === item.value ? 'text-primary border-b-2 border-primary' : (isScrolled || currentPage !== 'home' ? 'text-dark' : 'text-white')}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant={(isScrolled || currentPage !== 'home') ? 'primary' : 'white'} onClick={onOpenModal}>
            Agendar Agora
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2 bg-dark' : (isScrolled || currentPage !== 'home' ? 'bg-dark' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isMenuOpen ? 'opacity-0 bg-dark' : (isScrolled || currentPage !== 'home' ? 'bg-dark' : 'bg-white')}`}></div>
          <div className={`w-6 h-0.5 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2 bg-dark' : (isScrolled || currentPage !== 'home' ? 'bg-dark' : 'bg-white')}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl p-6 flex flex-col gap-4">
          {menuItems.map((item) => (
            <button 
              key={item.value} 
              className={`text-lg font-semibold text-left p-2 ${currentPage === item.value ? 'text-primary' : 'text-dark'}`}
              onClick={() => {
                onNavigate(item.value);
                setIsMenuOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
          <Button variant="primary" className="w-full" onClick={onOpenModal}>Agendar Agora</Button>
        </div>
      )}
    </header>
  );
};

export default Header;
