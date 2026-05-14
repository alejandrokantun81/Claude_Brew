export interface CafeEvent {
  id: string;
  title: string;
  description: string;
  day: string;
  time: string;
  image: string;
  tag: string;
  color: string;
}

export const events: CafeEvent[] = [
  {
    id: 'karaoke-viernes',
    title: 'Karaoke Night',
    description: 'Cada viernes abrimos el micrófono para todos. Canta tus canciones favoritas rodeado de buena gente, café y algo de comer. Sin reservación, solo ganas de pasarla bien.',
    day: 'Todos los viernes',
    time: '7:00 PM – 11:00 PM',
    image: '/images/events/karaoke-viernes.webp',
    tag: 'Música en vivo',
    color: '#00a84f',
  },
  {
    id: 'brunch-sabado',
    title: 'Saturday Brunch',
    description: 'Los sábados el desayuno se convierte en una experiencia. Menú especial de brunch con huevos benedictinos, mimosas, pancakes de temporada y nuestros cafés de especialidad. Reserva tu lugar.',
    day: 'Todos los sábados',
    time: '9:00 AM – 1:00 PM',
    image: '/images/events/brunch-sabado.webp',
    tag: 'Brunch',
    color: '#ffd600',
  },
];
