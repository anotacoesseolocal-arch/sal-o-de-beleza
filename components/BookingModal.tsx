
import React, { useState } from 'react';
import Button from './Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: '',
    consent: false
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setStep(2);
    // After 2 seconds redirect to whatsapp
    setTimeout(() => {
        const text = `Olá! Meu nome é ${formData.name}. Gostaria de agendar o serviço de ${formData.service} para o dia ${formData.date} às ${formData.time}.`;
        window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`, '_blank');
        onClose();
        setStep(1);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl relative z-10 overflow-hidden animate-zoomIn">
        {step === 1 ? (
          <div className="p-8 md:p-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold font-montserrat text-dark">
                Agendamento <span className="text-primary">Rápido</span>
              </h2>
              <button onClick={onClose} className="text-3xl text-dark/20 hover:text-dark">×</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark/60 uppercase">Nome Completo</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-5 py-4 bg-neutral rounded-2xl focus:ring-2 focus:ring-primary outline-none" placeholder="Como podemos te chamar?" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark/60 uppercase">WhatsApp</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} className="w-full px-5 py-4 bg-neutral rounded-2xl focus:ring-2 focus:ring-primary outline-none" placeholder="(00) 00000-0000" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-dark/60 uppercase">Tipo de Serviço</label>
                <select required name="service" value={formData.service} onChange={handleChange} className="w-full px-5 py-4 bg-neutral rounded-2xl focus:ring-2 focus:ring-primary outline-none">
                  <option value="">Selecione um serviço</option>
                  <option>Transformação Capilar</option>
                  <option>Maquiagem Profissional</option>
                  <option>Estética Facial</option>
                  <option>Design de Unhas</option>
                  <option>Consulta Digital Grátis</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark/60 uppercase">Data Preferida</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-5 py-4 bg-neutral rounded-2xl focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark/60 uppercase">Horário</label>
                  <input required type="time" name="time" value={formData.time} onChange={handleChange} className="w-full px-5 py-4 bg-neutral rounded-2xl focus:ring-2 focus:ring-primary outline-none" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} className="w-5 h-5 accent-primary" />
                <label htmlFor="consent" className="text-sm text-dark/60">Desejo receber dicas de beleza exclusivas por WhatsApp</label>
              </div>

              <Button type="submit" variant="primary" className="w-full h-16 text-lg">
                Confirmar Agendamento
              </Button>
              <p className="text-center text-xs text-dark/40">Vagas limitadas a 5 agendamentos por dia.</p>
            </form>
          </div>
        ) : (
          <div className="p-16 text-center space-y-6">
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-5xl mx-auto">
              ✓
            </div>
            <h2 className="text-3xl font-bold text-dark">Solicitação Enviada!</h2>
            <p className="text-xl text-dark/60 leading-relaxed">
              Estamos te redirecionando para o nosso WhatsApp para confirmar os detalhes finais. 
              Sua beleza merece esse cuidado especial.
            </p>
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
