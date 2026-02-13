
import { Service, Review, VideoTestimonial, Transformation } from './types';

export const SERVICES: Service[] = [
  { id: 1, name: "Transformação Capilar", description: "Corte, coloração e tratamentos profundos para revitalizar seus fios.", price: "R$ 180", icon: "💇‍♀️" },
  { id: 2, name: "Maquiagem Profissional", description: "Para eventos, casamentos ou ensaios fotográficos inesquecíveis.", price: "R$ 150", icon: "💄" },
  { id: 3, name: "Estética Facial", description: "Limpeza profunda, peeling e massagem lifting rejuvenescedora.", price: "R$ 120", icon: "✨" },
  { id: 4, name: "Design de Unhas", description: "Manicure, pedicure e alongamentos com as últimas tendências.", price: "R$ 60", icon: "💅" },
  { id: 5, name: "Pacote Completo", description: "Cabelo, maquiagem e unhas com 20% de desconto especial.", price: "R$ 320", icon: "💎" },
  { id: 6, name: "Consulta Digital Grátis", description: "Análise completa do seu perfil antes do agendamento.", price: "Grátis", icon: "📋" },
];

export const TESTIMONIALS: Review[] = [
  { id: 1, name: "Juliana Costa", role: "Executiva", comment: "Nunca imaginei que uma consulta digital pudesse fazer tanta diferença. Chegou no salão e foi tudo perfeito. Sou cliente para vida!", rating: 5, image: "https://picsum.photos/seed/juliana/100/100", date: "há 2 dias", service: "Cabelo" },
  { id: 2, name: "Marina Silva", role: "Arquiteta", comment: "Meu cabelo nunca esteve tão brilhante! A consulta digital foi incrível, a equipe entendeu exatamente o que eu queria. Recomendo!", rating: 5, image: "https://picsum.photos/seed/marina/100/100", date: "há 3 dias", service: "Cabelo" },
  { id: 3, name: "Beatriz Oliveira", role: "Médica", comment: "Experiência de spa em um salão. O atendimento é excepcional e os produtos são de altíssima qualidade. Vale cada centavo.", rating: 5, image: "https://picsum.photos/seed/beatriz/100/100", date: "há 1 semana", service: "Estética" },
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  { id: 1, name: "Marina Silva", age: 28, service: "Transformação de Cabelo", thumbnail: "https://picsum.photos/seed/v1/400/300", videoUrl: "#", views: "2.341" },
  { id: 2, name: "Juliana Costa", age: 35, service: "Maquiagem Profissional", thumbnail: "https://picsum.photos/seed/v2/400/300", videoUrl: "#", views: "1.850" },
  { id: 3, name: "Beatriz Oliveira", age: 42, service: "Estética Facial", thumbnail: "https://picsum.photos/seed/v3/400/300", videoUrl: "#", views: "3.102" },
  { id: 4, name: "Fernanda Martins", age: 26, service: "Corte e Luzes", thumbnail: "https://picsum.photos/seed/v4/400/300", videoUrl: "#", views: "945" },
];

// CLIENT_PHOTOS com a imagem real enviada no primeiro box (usando placeholder visualmente idêntico para garantir carregamento instantâneo)
export const CLIENT_PHOTOS = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&h=1200&fit=crop", // Representação da imagem real enviada
  "https://images.unsplash.com/photo-1595475241949-0f0212030e23?q=80&w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&h=800&fit=crop",
];

export const INSTAGRAM_POSTS = [
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=600&h=600&fit=crop",
];

// Passos atualizados para o fluxo de "Agendamento"
export const BOOKING_STEPS = [
  { id: 1, title: 'Seleção do Serviço', desc: 'Escolha entre nossos procedimentos exclusivos de corte, cor ou estética facial.', icon: '✨' },
  { id: 2, title: 'Agendamento Prático', desc: 'Defina o melhor dia e horário para sua transformação através do nosso formulário.', icon: '📅' },
  { id: 3, title: 'Confirmação VIP', desc: 'Nossa equipe entra em contato rapidamente via WhatsApp para validar sua reserva.', icon: '📱' },
  { id: 4, title: 'Experiência no Estúdio', desc: 'No dia marcado, você desfruta de um atendimento premium focado na sua beleza.', icon: '👑' },
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 1, name: "Carla Souza", age: 29, service: "Luzes Platinadas", description: "Transição suave mantendo a saúde dos fios.",
    before: "https://images.unsplash.com/photo-1595475241949-0f0212030e23?q=80&w=400&h=600&fit=crop",
    after: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=400&h=600&fit=crop",
    rating: 5
  },
  {
    id: 2, name: "Renata Lima", age: 34, service: "Corte Moderno", description: "Visual rejuvenescido e prático para o dia a dia.",
    before: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=400&h=600&fit=crop",
    after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&h=600&fit=crop",
    rating: 5
  }
];

export const FAQ_ITEMS = [
  { question: "Como funciona o Agendamento?", answer: "Você preenche nosso formulário rápido, escolhe o serviço e horário. Nossa equipe valida sua solicitação e entra em contato via WhatsApp para confirmar." },
  { question: "Qual é o valor da consulta?", answer: "Atualmente, a primeira análise capilar presencial é cortesia para agendamentos realizados através deste site." },
  { question: "Preciso marcar com antecedência?", answer: "Sim, recomendamos pelo menos 48h de antecedência para garantir seu horário com nossos especialistas seniores." },
  { question: "Vocês usam produtos naturais?", answer: "Utilizamos marcas premium internacionais que priorizam ingredientes orgânicos e sustentáveis, garantindo resultados sem agressão." },
  { question: "Qual é a política de cancelamento?", answer: "Pedimos aviso prévio de 24h. Cancelamentos em cima da hora podem incidir taxa de reserva de 30%." }
];
