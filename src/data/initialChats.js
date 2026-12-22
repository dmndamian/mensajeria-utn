const minutesAgo = (minutes) => Date.now() - minutes * 60_000

export const initialChats = [
  {
    id: 'lucia',
    name: 'Lucía Fernández',
    about: 'Diseñando cosas lindas',
    unread: 2,
    messages: [
      { id: 'l1', fromMe: false, text: '¡Hola! ¿Viste los bocetos que te mandé?', time: minutesAgo(32) },
      { id: 'l2', fromMe: false, text: 'Avisame qué te parecen 🙂', time: minutesAgo(31) },
    ],
  },
  {
    id: 'martin',
    name: 'Martín Gómez',
    about: 'En el taller',
    unread: 0,
    messages: [
      { id: 'm1', fromMe: true, text: '¿Nos juntamos el jueves?', time: minutesAgo(180) },
      { id: 'm2', fromMe: false, text: 'Dale, a las 18 me queda bien.', time: minutesAgo(172) },
    ],
  },
  {
    id: 'equipo',
    name: 'Equipo de proyecto',
    about: 'Grupo del curso',
    unread: 1,
    messages: [
      { id: 'e1', fromMe: false, text: 'Recuerden que la entrega incluye el README.', time: minutesAgo(1560) },
    ],
  },
]

export const autoReplies = [
  '¡Buenísimo!',
  'Dale, lo veo y te cuento.',
  'Jaja, totalmente.',
  '¿Me contás un poco más?',
  'Perfecto, quedamos así.',
]
