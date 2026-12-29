/**
 * Dados editáveis da Tiga Barber.
 *
 * Edite somente este arquivo para trocar textos, contatos, horários,
 * serviços, valores, links e fotos da galeria.
 *
 * Campos vazios não quebram o site:
 * - price vazio            -> mostra "Consulte valores"
 * - open/close vazios      -> mostra "a definir"
 * - redes sociais vazias   -> o ícone some
 */
export const site = {
  name: 'Tiga Barber',
  // Endereço público. Ao usar domínio próprio, troque aqui e nos arquivos listados no README.
  url: 'https://tiga-barber.vercel.app',
  tagline: 'Seu estilo começa aqui.',
  subtagline: 'Mais que um corte, uma experiência.',

  whatsapp: {
    number: '5553999405049', // código do país + DDD + número, somente dígitos
    display: '(53) 99940-5049',
    message: 'Olá! Gostaria de agendar um horário na Tiga Barber.',
  },

  address: {
    street: 'Rua Dr. Arnaldo da Silva Ferreira, 415 - Sala 03',
    neighborhood: 'Fragata',
    city: 'Pelotas',
    state: 'RS',
    zip: '96040-050',
  },

  // Avaliações reais do Google, informadas pelo responsável pela barbearia.
  rating: {
    value: '4,9',
    max: 5,
    count: 110,
  },
  // TODO: trocar pelo link direto do perfil no Google (Google Maps > Avaliações).
  googleReviewsUrl: 'https://www.google.com/search?q=Tiga+Barber+Pelotas',

  // Horários de funcionamento. Formato HH:MM. Deixe vazio enquanto não definido.
  hours: [
    { day: 'Segunda-feira', open: '', close: '' },
    { day: 'Terça-feira', open: '', close: '' },
    { day: 'Quarta-feira', open: '', close: '' },
    { day: 'Quinta-feira', open: '', close: '' },
    { day: 'Sexta-feira', open: '', close: '' },
    { day: 'Sábado', open: '', close: '' },
    { day: 'Domingo', open: '', close: '' },
  ],

  // Preencha quando tiver os perfis. Campo vazio oculta o ícone.
  social: {
    instagram: '', // ex.: 'https://www.instagram.com/tigabarber'
    facebook: '',
  },

  // Imagens provisórias. Substitua os arquivos em public/images/ pelas fotos reais.
  images: {
    hero: '/images/hero.jpg',
    about: '/images/sobre.jpg',
  },

  // Preço: deixe vazio ou escreva, por exemplo, 'R$ 45'.
  services: [
    {
      name: 'Corte de cabelo',
      description: 'Corte moldado ao seu estilo, do clássico ao moderno, com acabamento limpo e bem definido.',
      price: '',
    },
    {
      name: 'Corte com tesoura',
      description: 'Trabalho detalhado com tesoura, para um visual leve, natural e com movimento.',
      price: '',
    },
    {
      name: 'Barba',
      description: 'Modelagem e alinhamento da barba, para um contorno uniforme e equilibrado com o seu rosto.',
      price: '',
    },
    {
      name: 'Barba com navalha',
      description: 'Barbear com navalha para um acabamento liso, preciso e cuidadoso.',
      price: '',
    },
    {
      name: 'Aparar a barba',
      description: 'Ajuste de comprimento e contorno para manter a barba sempre alinhada e em ordem.',
      price: '',
    },
    {
      name: 'Raspar a cabeça',
      description: 'Acabamento uniforme na máquina ou na navalha, para um visual limpo e marcante.',
      price: '',
    },
    {
      name: 'Sobrancelha',
      description: 'Alinhamento e definição das sobrancelhas para completar o visual com discrição.',
      price: '',
    },
  ],

  // Galeria. Troque os arquivos em public/images/galeria/ mantendo estes nomes,
  // ou altere src/alt aqui. Sem arquivo, aparece um painel da marca no lugar.
  gallery: {
    categories: [
      { id: 'cortes', label: 'Cortes masculinos' },
      { id: 'acabamentos', label: 'Acabamentos' },
      { id: 'barbas', label: 'Barbas' },
      { id: 'ambiente', label: 'Ambiente' },
    ],
    items: [
      { category: 'cortes', src: '/images/galeria/cortes-01.jpg', alt: 'Corte masculino moderno' },
      { category: 'cortes', src: '/images/galeria/cortes-02.jpg', alt: 'Corte masculino clássico' },
      { category: 'acabamentos', src: '/images/galeria/acabamentos-01.jpg', alt: 'Acabamento com navalha' },
      { category: 'acabamentos', src: '/images/galeria/acabamentos-02.jpg', alt: 'Contorno e acabamento' },
      { category: 'barbas', src: '/images/galeria/barbas-01.jpg', alt: 'Barba aparada e modelada' },
      { category: 'barbas', src: '/images/galeria/barbas-02.jpg', alt: 'Barba com contorno definido' },
      { category: 'ambiente', src: '/images/galeria/ambiente-01.jpg', alt: 'Ambiente da barbearia' },
      { category: 'ambiente', src: '/images/galeria/ambiente-02.jpg', alt: 'Cadeira de atendimento' },
    ],
  },
};
