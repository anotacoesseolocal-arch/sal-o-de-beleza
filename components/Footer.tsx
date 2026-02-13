
import React from 'react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-dark text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-3xl font-bold font-montserrat">
              BEAUTY<span className="text-gold">STUDIO</span>
            </div>
            <p className="text-neutral opacity-60 leading-relaxed">
              Redefinindo o conceito de beleza através de tecnologia, personalização e carinho genuíno. 
              Sua melhor versão começa conosco.
            </p>
            <div className="flex gap-4">
              {['Ig', 'Fb', 'Wp'].map(social => (
                <a key={social} href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold">Links Rápidos</h4>
            <ul className="space-y-3 text-neutral opacity-60">
              <li><a href="#serviços" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#resultados" className="hover:text-primary transition-colors">Resultados</a></li>
              <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold">Contato</h4>
            <ul className="space-y-3 text-neutral opacity-60">
              <li className="flex gap-2">📍 Av. Paulista, 1000, SP</li>
              <li className="flex gap-2">📞 (11) 99999-9999</li>
              <li className="flex gap-2">✉️ contato@beautystudio.com</li>
              <li className="flex gap-2">⏰ Seg-Sáb: 09h - 20h</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold">Newsletter</h4>
            <p className="text-sm text-neutral opacity-60">Receba dicas de beleza e ofertas exclusivas no seu email.</p>
            <div className="flex flex-col gap-3">
              <input className="bg-white/10 border border-white/20 rounded-full px-5 py-3 outline-none focus:border-primary" placeholder="Seu melhor e-mail" />
              <Button variant="primary" className="w-full">Inscrever</Button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-sm text-neutral opacity-40">
          <p>© 2024 Beauty Studio. Todos os direitos reservados. Feito com ✨ pela sua transformação.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
