export const instagram = 'https://www.instagram.com/studioluanalopes/'
export const maps = 'https://www.google.com/maps/search/?api=1&query=Rua+Felipe+Schmidt+390+Centro+Florianopolis+SC'
export const wa = (text = 'Olá, Fina Flor! Gostaria de agendar uma avaliação.') =>
  `https://wa.me/554899757877?text=${encodeURIComponent(text)}`

export const navigation = [
  ['Início', 'inicio'],
  ['Tratamentos', 'tratamentos'],
  ['Sobre', 'sobre'],
  ['Resultados', 'resultados'],
  ['Galeria', 'galeria'],
  ['Depoimentos', 'depoimentos'],
  ['Contato', 'contato'],
] as const

export const treatments = [
  {
    name: 'Harmonização facial',
    image: 'facial',
    position: 'center 37%',
    intro: 'Equilíbrio e definição, preservando a sua expressão.',
    detail: 'Um olhar cuidadoso para as proporções do rosto. Na avaliação, conversamos sobre o que você deseja realçar e quais opções respeitam melhor os seus traços.',
  },
  {
    name: 'Rejuvenescimento',
    image: 'rejuvenescimento',
    position: 'center 33%',
    intro: 'Suavidade e vitalidade em cada fase da vida.',
    detail: 'Cuidados voltados à qualidade da pele e aos sinais do tempo. A proposta é definida após avaliar sua pele, sua rotina e suas expectativas.',
  },
  {
    name: 'Tratamentos corporais',
    image: 'corporal',
    position: 'center 43%',
    intro: 'Cuidado individualizado para o seu corpo.',
    detail: 'A avaliação é o primeiro passo para conversar sobre textura, contorno e outras necessidades do corpo, com orientações adequadas ao seu caso.',
  },
  {
    name: 'Cuidados com a pele',
    image: 'pele',
    position: 'center 42%',
    intro: 'Atenção à textura e ao viço da sua pele.',
    detail: 'Uma abordagem que considera o seu tipo de pele e a sua rotina. Conheça as opções para cuidar da textura e da luminosidade sem perder de vista o que a sua pele precisa.',
  },
] as const

export const values = [
  { icon: 'spark', title: 'Beleza natural', detail: 'Realçamos o que já é seu, respeitando seus traços e sua expressão.' },
  { icon: 'shield', title: 'Segurança e ciência', detail: 'Avaliação profissional e indicação responsável em cada etapa.' },
  { icon: 'heart', title: 'Cuidado personalizado', detail: 'Escuta e atenção ao que faz sentido para você, sem protocolos padronizados.' },
  { icon: 'tech', title: 'Tecnologia com critério', detail: 'Recursos selecionados de acordo com a avaliação e os objetivos de cada pessoa.' },
] as const

export const faq = [
  ['Como funciona a primeira avaliação?', 'A Dra. Luana conversa com você sobre seus objetivos, avalia suas necessidades e explica quais cuidados podem fazer sentido para o seu caso.'],
  ['Como posso consultar valores e horários?', 'Fale com a clínica pelo WhatsApp. O valor de um tratamento depende da indicação e do plano definido na avaliação.'],
  ['Preciso de algum preparo antes do atendimento?', 'As orientações dependem do procedimento. Se houver preparo específico, a clínica poderá orientar você antes da consulta.'],
  ['Onde fica a Fina Flor?', 'No Centro de Florianópolis, na Rua Felipe Schmidt, 390, 1º andar, sala 109. A seção de contato tem um link com a rota no Google Maps.'],
] as const

export const photos = {
  hero: [1536, 1024],
  facial: [384, 740],
  rejuvenescimento: [384, 740],
  corporal: [384, 740],
  pele: [384, 740],
  luana: [401, 552],
  antes: [172, 317],
  depois: [173, 317],
} as const

export type PhotoName = keyof typeof photos

export const gallery = [
  { image: 'antes', label: 'Antes' },
  { image: 'depois', label: 'Depois' },
] as const

export const nailPhotos = [
  { file: 'unhas-1.jpg', width: 901, height: 895, alt: 'Unhas quadradas com esmaltação verde-esmeralda brilhante' },
  { file: 'unhas-2.jpg', width: 910, height: 895, alt: 'Unhas amendoadas com esmaltação azul royal' },
  { file: 'unhas-3.jpg', width: 720, height: 892, alt: 'Unhas amendoadas com esmaltação lilás intensa' },
  { file: 'unhas-4.jpg', width: 911, height: 835, alt: 'Unhas francesinhas clássicas para noiva' },
  { file: 'unhas-5.jpg', width: 772, height: 895, alt: 'Francesinha vermelha delicada com pequenos corações' },
  { file: 'unhas-6.jpg', width: 907, height: 897, alt: 'Unhas quadradas com esmaltação vinho bordô' },
] as const
