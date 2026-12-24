import type { IconName } from '@/brand/icons'

export type Lang = 'en' | 'es'

// The AIs and spaces of the example. Access starts with one AI that cannot read Personal, so the
// table has something to show before anyone touches it.
export const AIS = ['Claude', 'Codex', 'Cursor'] as const
export type Access = boolean[][]
export const startAccess: Access = [
  [true, true, false],
  [true, true, false],
  [true, false, false],
]
export const PERSONAL = 1

type Copy = {
  meta: { title: string; description: string }
  hero: { title: string[]; lead: string; code: string; needs: string }
  demo: {
    ask: string
    question: string
    answers: string[]
    none: string
    memory: string
    sources: { icon: IconName; text: string }[]
    noSources: string
    can: string
    cannot: string
    allow: string
    try: string
    unseen: string
    invented: string
  }
  gather: {
    title: string
    steps: { title: string; text: string }[]
    query: string
    replies: string
    answer: string
    pieces: { icon: IconName; from: string; text: string; hit?: boolean }[]
  }
  access: { title: string; text: string; spaces: string[]; on: string; off: string; note: string }
  leaves: {
    title: string
    stay: { title: string; items: string[] }
    go: { title: string; items: string[] }
  }
  app: {
    title: string
    text: string
    tabs: { id: string; name: string; text: string; alt: string }[]
    note: string
  }
  start: {
    title: string
    steps: { title: string; text: string }[]
    terminal: string
    guide: string
  }
  open: {
    title: string
    text: string
    links: { label: string; href: string }[]
    soon: string
    items: { title: string; text: string }[]
  }
  faq: { title: string; items: { q: string; a: string }[] }
  end: string
}

export const home: Record<Lang, Copy> = {
  en: {
    meta: {
      title: 'Knode: switch AI, keep your memory',
      description:
        'Knode keeps your notes, conversations, mail and meetings in one memory on your Mac, and the AIs you allow can search it. Free and open source.',
    },
    hero: {
      title: ['Switch AI.', 'Keep your', 'memory.'],
      lead: 'Knode keeps your notes, conversations, mail and meetings in one memory on your Mac. Claude, Codex, Cursor and the other AIs you allow can search it.',
      code: 'See the code',
      needs: 'Free and open source. macOS 26 or later, no account.',
    },
    demo: {
      ask: 'Ask',
      question: 'What did I promise Grace for Friday?',
      answers: [
        'To bring dessert, and to book a table for four at nine. You said the part about the table on the phone.',
        'Two things: the dessert, and a table for four at nine. The table was your idea, on the call.',
        'Dessert, and the booking: four people, at nine. You offered to book when you two spoke.',
      ],
      none: 'I find nothing about Grace in what I can read.',
      memory: 'Found in your memory',
      sources: [
        { icon: 'chat', text: 'Message from Grace, Monday' },
        { icon: 'people', text: 'Call with Grace, Tuesday' },
      ],
      noSources: 'Nothing it can see',
      can: 'can read Personal',
      cannot: 'cannot read Personal',
      allow: 'may read Personal',
      try: 'Take its access away and look again.',
      unseen: 'For this AI, that space does not even exist.',
      invented: 'Example with invented data.',
    },
    gather: {
      title: 'What you know is in ten places. Put it in one.',
      steps: [
        {
          title: 'It is scattered today',
          text: 'A message here, a call there, a decision inside a chat you closed last week. No AI sees the whole picture.',
        },
        {
          title: 'Knode brings it together',
          text: 'You choose what comes in. Each piece keeps its date and its source, in a file on your Mac.',
        },
        {
          title: 'Your AI finds what matters',
          text: 'It searches by words and by meaning, and reads only the notes that answer.',
        },
      ],
      query: 'dinner with Grace',
      replies: 'Your AI answers',
      answer: 'You bring dessert, and you book a table at nine.',
      pieces: [
        { icon: 'mail', from: 'Mail', text: 'Tickets to Lisbon confirmed' },
        { icon: 'chat', from: 'Message', text: 'Can you bring dessert on Friday?', hit: true },
        { icon: 'terminal', from: 'Chat with Claude', text: 'We chose SQLite: a single file' },
        { icon: 'people', from: 'Call', text: '“I’ll book the table, at nine”', hit: true },
        { icon: 'file', from: 'Photo', text: 'Whiteboard: 3 phases, April' },
        { icon: 'note', from: 'Note', text: 'Tram 28, sardines, a raincoat' },
      ],
    },
    access: {
      title: 'You decide what each one reads',
      text: 'Keep work on one side and your own life on the other. A closed space is invisible: the AI does not know it is there. Try it.',
      spaces: ['Work', 'Personal', 'Health'],
      on: 'Reads',
      off: 'Can’t see it',
      note: 'Permissions apply through Knode. A program that can open all your files could open the file itself.',
    },
    leaves: {
      title: 'What stays on your Mac, and what leaves',
      stay: {
        title: 'Stays',
        items: [
          'Your memory, in a file you own',
          'Search, by words and by meaning',
          'Transcripts of meetings and recordings',
          'The history of who changed what',
        ],
      },
      go: {
        title: 'Leaves, because you allow it',
        items: [
          'What an AI reads goes to the company behind it, like anything you type to it',
          'The connections you turn on, such as Gmail or Slack, talk to their own servers',
          'The search model is downloaded once, about 490 MB',
        ],
      },
    },
    app: {
      title: 'Read it, correct it, undo it',
      text: 'Your memory is not a black box. Open the app and see what your AIs saved.',
      tabs: [
        {
          id: 'note',
          name: 'Notes',
          text: 'Everything is a note you can read and edit, linked to where it came from.',
          alt: 'The Knode app with a note about a dinner: what was promised, and links to the call and the message it came from.',
        },
        {
          id: 'compare',
          name: 'History',
          text: 'Every change says who made it. Undo one, or bring back an earlier version.',
          alt: 'The history of a note: three versions, by Claude Code, by Codex and by you, with the changed lines marked and a button to undo.',
        },
        {
          id: 'search',
          name: 'Search',
          text: 'Notes, messages and calls come up together.',
          alt: 'Searching for Friday: a note, a call, a message and a list of books come up together.',
        },
        {
          id: 'map',
          name: 'Map',
          text: 'See how decisions, people and projects connect.',
          alt: 'A map of eleven notes joined by their links, with a different shape for decisions, ideas, projects and sources.',
        },
      ],
      note: 'Real screens of the app, with invented notes.',
    },
    start: {
      title: 'Ready in three steps',
      steps: [
        {
          title: 'Open Knode',
          text: 'Create your first space, or bring the notes you have in Obsidian, Notion or Apple Notes.',
        },
        {
          title: 'Click Connect',
          text: 'Knode finds the AIs on your Mac. You choose which come in, and to which spaces.',
        },
        { title: 'Ask', text: 'Ask one AI about something you told another.' },
      ],
      terminal: 'Prefer the terminal?',
      guide: 'All the ways to install it',
    },
    open: {
      title: 'Free, open and yours',
      text: 'The app costs nothing and its code is public. You pay for the AIs you use separately. If Knode ever disappears, your file still opens: the format is documented and everything exports to Markdown.',
      links: [
        { label: 'Read the code', href: 'https://github.com/knodemd/knode' },
        { label: 'Read the .knode format', href: 'https://github.com/knodemd/format' },
      ],
      soon: 'On the way',
      items: [
        { title: 'iPhone and iPad', text: 'Read, search and save from your phone.' },
        {
          title: 'Encrypted sync',
          text: 'Through iCloud, or through a server you can host yourself. Free.',
        },
        { title: 'Teams', text: 'Share a space and decide who reads and who writes.' },
      ],
    },
    faq: {
      title: 'Questions',
      items: [
        {
          q: 'Do I need to know how to code?',
          a: 'No. Open the app and click Connect next to each AI it finds. If you like the terminal, there is a command for everything.',
        },
        {
          q: 'Does it work with ChatGPT?',
          a: 'You can import your ChatGPT history today. ChatGPT itself cannot read Knode yet. Codex, also from OpenAI, can.',
        },
        {
          q: 'My AI already has memory. Why another?',
          a: 'Keep it. That memory stays inside that AI. This one works with the others too, and you can open it and correct it.',
        },
        {
          q: 'Does it save everything I do?',
          a: 'Once you use a space, it saves the conversations of the supported AIs on your Mac, and you can turn that off. Mail, chats and meetings only come in if you connect them.',
        },
        {
          q: 'Is the file encrypted on disk?',
          a: 'Knode does not encrypt it yet. Your Mac’s own encryption, FileVault, protects it if you have it on.',
        },
        {
          q: 'How do you say it?',
          a: 'Like “node”. The k is silent, as in “knowledge”.',
        },
      ],
    },
    end: 'Say it once.',
  },
  es: {
    meta: {
      title: 'Knode: cambia de IA, no de memoria',
      description:
        'Knode reúne tus notas, conversaciones, correo y reuniones en una sola memoria, en tu Mac, y las IA que autorices pueden buscar en ella. Gratis y de código abierto.',
    },
    hero: {
      title: ['Cambia de IA.', 'No de', 'memoria.'],
      lead: 'Knode reúne tus notas, conversaciones, correo y reuniones en una sola memoria, en tu Mac. Claude, Codex, Cursor y las demás IA que autorices pueden buscar en ella.',
      code: 'Ver el código',
      needs: 'Gratis y de código abierto. macOS 26 o posterior, sin cuenta.',
    },
    demo: {
      ask: 'Pregunta a',
      question: '¿Qué le prometí a Grace para el viernes?',
      answers: [
        'Llevar el postre y reservar mesa para cuatro a las nueve. Lo de la mesa lo dijiste por teléfono.',
        'Dos cosas: el postre y una mesa para cuatro a las nueve. La mesa la propusiste tú, en la llamada.',
        'El postre y la reserva: cuatro personas, a las nueve. Te ofreciste a reservar cuando hablasteis.',
      ],
      none: 'No encuentro nada sobre Grace en lo que puedo leer.',
      memory: 'Encontrado en tu memoria',
      sources: [
        { icon: 'chat', text: 'Mensaje de Grace, lunes' },
        { icon: 'people', text: 'Llamada con Grace, martes' },
      ],
      noSources: 'Nada que pueda ver',
      can: 'puede leer Personal',
      cannot: 'no puede leer Personal',
      allow: 'puede leer Personal',
      try: 'Quítale el permiso y vuelve a mirar.',
      unseen: 'Para esta IA, ese espacio ni siquiera existe.',
      invented: 'Ejemplo con datos inventados.',
    },
    gather: {
      title: 'Lo que sabes está en diez sitios. Ponlo en uno.',
      steps: [
        {
          title: 'Hoy está repartido',
          text: 'Un mensaje aquí, una llamada allí, una decisión en un chat que cerraste la semana pasada. Ninguna IA lo ve entero.',
        },
        {
          title: 'Knode lo reúne',
          text: 'Tú eliges qué entra. Cada cosa conserva su fecha y su origen, en un archivo de tu Mac.',
        },
        {
          title: 'Tu IA encuentra lo que importa',
          text: 'Busca por palabras y por significado, y lee solo las notas que responden.',
        },
      ],
      query: 'cena con Grace',
      replies: 'Tu IA responde',
      answer: 'Llevas el postre y reservas mesa a las nueve.',
      pieces: [
        { icon: 'mail', from: 'Correo', text: 'Billetes a Lisboa confirmados' },
        { icon: 'chat', from: 'Mensaje', text: '¿Traes tú el postre el viernes?', hit: true },
        { icon: 'terminal', from: 'Chat con Claude', text: 'Elegimos SQLite: un archivo' },
        { icon: 'people', from: 'Llamada', text: '«Yo reservo mesa a las nueve»', hit: true },
        { icon: 'file', from: 'Foto', text: 'Pizarra: 3 fases, abril' },
        { icon: 'note', from: 'Nota', text: 'Tranvía 28, sardinas, paraguas' },
      ],
    },
    access: {
      title: 'Tú decides qué lee cada una',
      text: 'El trabajo por un lado y tu vida por otro. Un espacio cerrado es invisible: la IA no sabe que está ahí. Pruébalo.',
      spaces: ['Trabajo', 'Personal', 'Salud'],
      on: 'Lo lee',
      off: 'No lo ve',
      note: 'Los permisos se aplican a través de Knode. Un programa que pueda abrir todos tus archivos podría abrir el archivo directamente.',
    },
    leaves: {
      title: 'Qué se queda en tu Mac y qué sale',
      stay: {
        title: 'Se queda',
        items: [
          'Tu memoria, en un archivo que es tuyo',
          'La búsqueda, por palabras y por significado',
          'Las transcripciones de reuniones y audios',
          'El historial de quién cambió qué',
        ],
      },
      go: {
        title: 'Sale, porque tú lo permites',
        items: [
          'Lo que lee una IA llega a la empresa que está detrás, igual que lo que le escribes',
          'Las conexiones que actives, como Gmail o Slack, hablan con sus propios servidores',
          'El modelo de búsqueda se descarga una vez, unos 490 MB',
        ],
      },
    },
    app: {
      title: 'Léela, corrígela, deshaz',
      text: 'Tu memoria no es una caja negra. Abre la app y mira qué han guardado tus IA.',
      tabs: [
        {
          id: 'note',
          name: 'Notas',
          text: 'Todo son notas que puedes leer y editar, enlazadas con su origen.',
          alt: 'La app de Knode con una nota sobre una cena: lo prometido y enlaces a la llamada y al mensaje de los que sale.',
        },
        {
          id: 'compare',
          name: 'Historial',
          text: 'Cada cambio dice quién lo hizo. Deshaz uno o recupera una versión anterior.',
          alt: 'El historial de una nota: tres versiones, de Claude Code, de Codex y tuya, con las líneas cambiadas marcadas y un botón para deshacer.',
        },
        {
          id: 'search',
          name: 'Búsqueda',
          text: 'Notas, mensajes y llamadas salen juntos.',
          alt: 'Búsqueda de «viernes»: salen juntos una nota, una llamada, un mensaje y una lista de libros.',
        },
        {
          id: 'map',
          name: 'Mapa',
          text: 'Mira cómo se unen decisiones, personas y proyectos.',
          alt: 'Un mapa de once notas unidas por sus enlaces, con una forma distinta para decisiones, ideas, proyectos y fuentes.',
        },
      ],
      note: 'Pantallas reales de la app, con notas inventadas.',
    },
    start: {
      title: 'Lista en tres pasos',
      steps: [
        {
          title: 'Abre Knode',
          text: 'Crea tu primer espacio o trae las notas que tienes en Obsidian, Notion o Notas de Apple.',
        },
        {
          title: 'Pulsa Conectar',
          text: 'Knode encuentra las IA de tu Mac. Tú eliges cuáles entran y a qué espacios.',
        },
        { title: 'Pregunta', text: 'Pregúntale a una IA por algo que le contaste a otra.' },
      ],
      terminal: '¿Prefieres la terminal?',
      guide: 'Todas las formas de instalarlo',
    },
    open: {
      title: 'Gratis, abierto y tuyo',
      text: 'La app no cuesta nada y su código es público. Las IA que uses las pagas aparte. Si Knode desaparece algún día, tu archivo se sigue abriendo: el formato está documentado y todo se exporta en Markdown.',
      links: [
        { label: 'Leer el código', href: 'https://github.com/knodemd/knode' },
        { label: 'Leer el formato .knode', href: 'https://github.com/knodemd/format' },
      ],
      soon: 'En camino',
      items: [
        { title: 'iPhone y iPad', text: 'Lee, busca y guarda desde el móvil.' },
        {
          title: 'Sincronización cifrada',
          text: 'Por iCloud o por un servidor que puedes alojar tú. Gratis.',
        },
        { title: 'Equipos', text: 'Comparte un espacio y decide quién lee y quién escribe.' },
      ],
    },
    faq: {
      title: 'Preguntas',
      items: [
        {
          q: '¿Tengo que saber programar?',
          a: 'No. Abre la app y pulsa Conectar junto a cada IA que encuentre. Si te gusta la terminal, hay un comando para todo.',
        },
        {
          q: '¿Funciona con ChatGPT?',
          a: 'Hoy puedes importar tu historial de ChatGPT. ChatGPT todavía no puede leer Knode. Codex, también de OpenAI, sí.',
        },
        {
          q: 'Mi IA ya tiene memoria. ¿Para qué quiero otra?',
          a: 'No la quites. Esa memoria se queda dentro de esa IA. Esta sirve también para las demás, y puedes abrirla y corregirla.',
        },
        {
          q: '¿Guarda todo lo que hago?',
          a: 'Cuando empiezas a usar un espacio, guarda las conversaciones de las IA compatibles de tu Mac, y puedes desactivarlo. El correo, los chats y las reuniones solo entran si los conectas.',
        },
        {
          q: '¿El archivo está cifrado en el disco?',
          a: 'Knode todavía no lo cifra. Lo protege el cifrado de tu Mac, FileVault, si lo tienes activado.',
        },
        { q: '¿Cómo se pronuncia?', a: 'Como «noud». La k no suena.' },
      ],
    },
    end: 'Cuéntalo una vez.',
  },
}
