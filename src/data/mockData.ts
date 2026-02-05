export const mockEvents = [
  {
    id: '1',
    title: 'Diseño básico de plantas solares',
    date: 'Sábado 6 de julio',
    time: '6:00 pm',
    location: 'Auditorio Principal',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    category: 'Académico',
    organizer: 'IEEE UTEC',
    description: 'Aprende los fundamentos del diseño de sistemas de energía solar.'
  },
  {
    id: '2',
    title: 'Curso Ansys',
    date: '18 julio',
    time: '24h',
    location: 'Virtual',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    category: 'Tecnología',
    organizer: 'Club de Ingeniería',
    description: 'Curso intensivo de simulación con Ansys.'
  },
  {
    id: '3',
    title: 'Honda en UTEC',
    date: 'Jueves, 04/07/2024',
    time: '4:00pm',
    location: 'Campus UTEC',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    category: 'Cultural',
    organizer: 'Relaciones Corporativas',
    description: 'Visita de representantes de Honda para charla sobre innovación.'
  },
  {
    id: '4',
    title: 'AUTO TEC',
    date: 'Martes, 06/07/2024',
    time: '4:00pm',
    location: 'Patio Central',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
    category: 'Tecnología',
    organizer: 'Club de Robótica',
    description: 'Competencia de vehículos autónomos.'
  },
  {
    id: '5',
    title: 'Smash bros torneo',
    date: 'Jueves, 11/07/2024',
    time: '4:00pm',
    location: 'Sala de Gaming',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',
    category: 'Social',
    organizer: 'Club de Gaming',
    description: 'Torneo de Super Smash Bros Ultimate.'
  },
];

export const mockRecommendedEvents = [
  {
    id: 'r1',
    title: 'Percepción y realidad',
    date: 'Sábado 29 de junio',
    time: '4:00 pm (virtual)',
    location: 'Zoom',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    category: 'Académico',
    organizer: 'Filosofía UTEC',
    matchPercentage: 95,
    matchReason: 'Coincide con tus intereses en académico y tienes disponibilidad el sábado por la tarde.'
  },
  {
    id: 'r2',
    title: 'Patentes en Perú: oportunidad y desafío',
    date: 'Miércoles, 3 de julio',
    time: '6:00 pm (A803)',
    location: 'Aula A803',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    category: 'Académico',
    organizer: 'Centro de Innovación',
    matchPercentage: 88,
    matchReason: 'Relacionado con emprendimiento, uno de tus intereses principales.'
  },
  {
    id: 'r3',
    title: 'Workshop de Inteligencia Artificial',
    date: 'Viernes, 12 de julio',
    time: '3:00 pm',
    location: 'Lab de Computación',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    category: 'Tecnología',
    organizer: 'Google Developer Group',
    matchPercentage: 92,
    matchReason: 'Perfecto para tu interés en tecnología y tienes tiempo libre ese día.'
  },
  {
    id: 'r4',
    title: 'Hackathon 2024',
    date: 'Sábado 20 - Domingo 21 de julio',
    time: '9:00 am - 6:00 pm',
    location: 'Campus UTEC',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    category: 'Tecnología',
    organizer: 'IEEE UTEC',
    matchPercentage: 90,
    matchReason: 'Evento de tecnología durante tu horario libre del fin de semana.'
  },
];

export const mockTimelineEvents = [
  {
    id: 't1',
    title: 'Taller de Python',
    date: 'Lunes',
    time: '10:00 - 12:00',
    location: 'Lab 301',
    category: 'Tecnología',
  },
  {
    id: 't2',
    title: 'Charla de Emprendimiento',
    date: 'Martes',
    time: '14:00 - 16:00',
    location: 'Auditorio',
    category: 'Académico',
  },
  {
    id: 't3',
    title: 'Torneo de Ajedrez',
    date: 'Miércoles',
    time: '16:00 - 18:00',
    location: 'Cafetería',
    category: 'Social',
  },
  {
    id: 't4',
    title: 'Cine Club',
    date: 'Jueves',
    time: '18:00 - 20:00',
    location: 'Auditorio',
    category: 'Cultural',
  },
  {
    id: 't5',
    title: 'Yoga Matutino',
    date: 'Viernes',
    time: '8:00 - 9:00',
    location: 'Terraza',
    category: 'Deportes',
  },
];

export const mockCommunityPosts = [
  {
    id: 'p1',
    author: 'María González',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    time: 'Hace 2 horas',
    content: '¡Increíble el workshop de IA de hoy! Aprendí muchísimo sobre redes neuronales. ¿Alguien más asistió?',
    tags: ['Tecnología', 'IA'],
    likes: 24,
    comments: 8,
  },
  {
    id: 'p2',
    author: 'Carlos Ruiz',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    time: 'Hace 5 horas',
    content: 'Buscando equipo para el hackathon del próximo mes. Necesitamos un diseñador UI/UX. ¡Únete!',
    tags: ['Hackathon', 'Equipo'],
    likes: 15,
    comments: 12,
  },
  {
    id: 'p3',
    author: 'Ana Flores',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    time: 'Hace 1 día',
    content: 'El evento de patentes estuvo genial. Ahora tengo más claro cómo proteger mi proyecto de tesis.',
    tags: ['Académico', 'Innovación'],
    likes: 31,
    comments: 5,
  },
];
