import type { Way } from '@/content/connections'
import type { MarkId } from '@/home/Mark'

export type Lang = 'en' | 'es'

// What you know, as six pieces. The same six cross the first half of the home page.
export type PieceId = 'message' | 'photo' | 'call' | 'chat' | 'mail' | 'note'

// The AIs and spaces of the example: what each one may read of Work, Personal and Health.
export const AIS: { name: string; mark: MarkId; reads: boolean[] }[] = [
  { name: 'Claude', mark: 'claude', reads: [true, true, false] },
  { name: 'ChatGPT', mark: 'chatgpt', reads: [false, true, true] },
  { name: 'Codex', mark: 'codex', reads: [true, true, false] },
  { name: 'Cursor', mark: 'cursor', reads: [true, false, false] },
  { name: 'Gemini CLI', mark: 'gemini', reads: [true, true, true] },
  { name: 'GitHub Copilot', mark: 'github-copilot', reads: [true, false, false] },
  { name: 'Windsurf', mark: 'windsurf', reads: [true, false, false] },
  { name: 'VS Code', mark: 'vscode', reads: [false, false, false] },
]

type Copy = {
  meta: { title: string; description: string }
  hero: { title: string[]; lead: string; code: string; needs: string }
  pieces: Record<PieceId, { mark: MarkId; from: string; text: string }>
  /** Three moments of one scene: the file, its links, an AI that follows them. */
  file: { title: string[]; text: string; name: string }
  links: {
    title: string[]
    text: string
    project: string
    about: string
    answers: string
    part: string
    derived: string
  }
  reads: {
    title: string[]
    text: string
    question: string
    found: string
    wait: string
    replies: { ai: string; mark: MarkId; text: string }[]
  }
  statement: (string | { piece: PieceId; after?: string })[]
  connect: {
    title: string[]
    text: string
    pick: string
    every: string
    hint: string
    ways: Record<Way, { short: string; text: string; card: string }>
    becomes: string
    asks: string
    owners: string
  }
  access: {
    title: string[]
    text: string
    others: string
    spaces: { name: string; holds: string; week: string }[]
    sees: string
    nothing: string
    question: string
    none: string
    note: string
  }
  leaves: {
    stay: { title: string; text: string; items: string[] }
    go: { title: string; text: string; items: string[] }
  }
  app: {
    text: string
    alt: string
    note: string
  }
  start: {
    title: string[]
    steps: { title: string; text: string }[]
    terminal: string
    guide: string
  }
  open: {
    title: string[]
    text: string
    links: { label: string; href: string }[]
    also: string
    items: { title: string; text: string }[]
  }
  faq: { title: string; items: { q: string; a: string }[] }
}

export const home: Record<Lang, Copy> = {
  en: {
    meta: {
      title: 'Knode: everything you know, in one file',
      description:
        'Knode keeps your notes, conversations, mail and meetings in one memory on your Mac, and the AIs you allow can search it. Free and open source.',
    },
    hero: {
      title: ['Everything you know,', 'in one file.'],
      lead: 'Your mail, chats, notes, meetings and AI conversations, together on your Mac. Claude, Codex, Cursor and the other AIs you allow can search them.',
      code: 'See the code',
      needs: 'Free and open source. macOS 26 or later, no account.',
    },
    pieces: {
      message: { mark: 'whatsapp', from: 'WhatsApp, Grace', text: 'Who books the hotel?' },
      photo: { mark: 'photos', from: 'Photos', text: 'The bridge in Lisbon' },
      call: { mark: 'meeting', from: 'Call with Grace', text: '“I’ll do it this week”' },
      chat: { mark: 'claude', from: 'Chat with Claude', text: 'Three days in Lisbon' },
      mail: { mark: 'gmail', from: 'Mail', text: 'Your flight, 14 March' },
      note: { mark: 'obsidian', from: 'Note', text: 'Tram 28, sardines' },
    },
    file: {
      title: ['One file', 'for all of it.'],
      text: 'Whatever you bring in becomes a note in a .knode file. It keeps its date and where it came from.',
      name: 'Personal.knode',
    },
    links: {
      title: ['And inside,', 'it all links up.'],
      text: 'A link says how two things relate: this answers that, this is part of the trip. You make them, or the AIs you let write.',
      project: 'Trip to Lisbon',
      about: 'Project',
      answers: 'answers',
      part: 'part of',
      derived: 'derived from',
    },
    reads: {
      title: ['Your AI follows', 'the links.'],
      text: 'It searches by words and by meaning, then follows the links to the rest. Change AI: the memory is the same.',
      question: 'What is left to do for Lisbon?',
      found: 'It found it in',
      wait: 'Looking in Personal.knode',
      replies: [
        {
          ai: 'Claude',
          mark: 'claude',
          text: 'Book the hotel. Grace asked who would, and you said on the call that you’d do it this week.',
        },
        {
          ai: 'Codex',
          mark: 'codex',
          text: 'Only the hotel. You told Grace on the phone that you would book it this week.',
        },
      ],
    },
    statement: [
      'Your messages',
      { piece: 'message', after: ',' },
      'your mail',
      { piece: 'mail', after: ',' },
      'Tuesday’s call',
      { piece: 'call', after: ',' },
      'your photos',
      { piece: 'photo', after: ',' },
      'your notes',
      { piece: 'note' },
      'and what you told your AIs',
      { piece: 'chat' },
      'live together, on your Mac. Switch AI and it all stays.',
    ],
    connect: {
      title: ['Connect what', 'you already use.'],
      text: 'You turn on each connection yourself. Nothing comes in until you do.',
      pick: 'Show the connections that',
      every: 'All',
      hint: 'Touch one to see what it brings and what it gets joined to.',
      ways: {
        live: {
          short: 'On their own',
          text: 'You connect them once and they stay up to date. Knode only reads them.',
          card: 'Comes in on its own, read only',
        },
        import: {
          short: 'You import',
          text: 'You import a file or a folder with what you already have, when you want.',
          card: 'You import it when you want',
        },
        reads: {
          short: 'They read',
          text: 'They read your file and write in it. Only the ones you allow, only the spaces you choose.',
          card: 'Reads and writes, if you allow it',
        },
      },
      becomes: 'In your file, for example',
      asks: 'When you ask it, for example',
      owners: 'Names and logos belong to their owners. Knode is not affiliated with them.',
    },
    access: {
      title: ['You decide', 'who reads what.'],
      text: 'Every AI gets its own permissions, space by space. A closed space is invisible to it: it does not know it is there. Try it.',
      others: 'And any other AI that speaks MCP.',
      spaces: [
        {
          name: 'Work',
          holds: 'The launch, the budget',
          week: 'Monday: the launch meeting, at ten.',
        },
        {
          name: 'Personal',
          holds: 'Friends, the trip',
          week: 'Friday: Grace’s dinner. Bring dessert.',
        },
        {
          name: 'Health',
          holds: 'Test results',
          week: 'Thursday: the dentist, at five.',
        },
      ],
      sees: 'What * can see',
      nothing: 'Nothing. Every space is closed to it.',
      question: 'What do I have this week?',
      none: 'I find nothing about this week in what I can read.',
      note: 'Example with invented data. Permissions apply through Knode. A program that can open all your files could open the file itself.',
    },
    leaves: {
      stay: {
        title: 'Stays',
        text: 'On your Mac, with no account and no server of ours.',
        items: [
          'Your memory, in a file you own',
          'Search, by words and by meaning',
          'Transcripts of meetings and recordings',
          'The history of who changed what',
        ],
      },
      go: {
        title: 'Leaves',
        text: 'Because you allow it.',
        items: [
          'What an AI reads goes to the company behind it, like anything you type to it',
          'The connections you turn on, such as Gmail or Slack, talk to their own servers',
          'The search model is downloaded once, about 490 MB',
        ],
      },
    },
    app: {
      text: 'The app shows what is in the file. Read it, correct it, undo what an AI changed.',
      alt: 'The Knode app with a note open, Dinner with Grace, and its links to a call and a message.',
      note: 'A real screen of the app, with invented notes.',
    },
    start: {
      title: ['Ready in three steps.'],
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
      title: ['Free, open', 'and yours.'],
      text: 'The app costs nothing and its code is public. You pay for the AIs you use separately. If Knode ever disappears, your file still opens: the format is documented and everything exports to Markdown.',
      links: [
        { label: 'Read the code', href: 'https://github.com/knodemd/knode' },
        { label: 'Read the .knode format', href: 'https://github.com/knodemd/format' },
      ],
      also: 'Also included',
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
          a: 'Yes. Import your ChatGPT history, and turn on remote access so ChatGPT can search the spaces you choose while your Mac is on. Claude on the web and on your phone work the same way.',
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
          a: 'Your Mac encrypts it if you have FileVault on. Knode does not add its own encryption on disk. When you sync, everything is encrypted before it leaves.',
        },
        {
          q: 'How do you say it?',
          a: 'Like “node”. The k is silent, as in “knowledge”.',
        },
      ],
    },
  },
  es: {
    meta: {
      title: 'Knode: todo lo que sabes, en un archivo',
      description:
        'Knode reúne tus notas, conversaciones, correo y reuniones en una sola memoria, en tu Mac, y las IA que autorices pueden buscar en ella. Gratis y de código abierto.',
    },
    hero: {
      title: ['Todo lo que sabes,', 'en un archivo.'],
      lead: 'Tu correo, chats, notas, reuniones y conversaciones con IA, juntos en tu Mac. Claude, Codex, Cursor y las demás IA que autorices pueden buscar en ellos.',
      code: 'Ver el código',
      needs: 'Gratis y de código abierto. macOS 26 o posterior, sin cuenta.',
    },
    pieces: {
      message: { mark: 'whatsapp', from: 'WhatsApp, Grace', text: '¿Quién reserva el hotel?' },
      photo: { mark: 'photos', from: 'Fotos', text: 'El puente de Lisboa' },
      call: { mark: 'meeting', from: 'Llamada con Grace', text: '«Lo hago esta semana»' },
      chat: { mark: 'claude', from: 'Chat con Claude', text: 'Tres días en Lisboa' },
      mail: { mark: 'gmail', from: 'Correo', text: 'Tu vuelo, 14 de marzo' },
      note: { mark: 'obsidian', from: 'Nota', text: 'Tranvía 28, sardinas' },
    },
    file: {
      title: ['Un archivo', 'para todo.'],
      text: 'Cada cosa que entra es una nota dentro de un archivo .knode. Conserva su fecha y de dónde vino.',
      name: 'Personal.knode',
    },
    links: {
      title: ['Y dentro, todo', 'se enlaza.'],
      text: 'Un enlace dice qué relación hay: esto responde a aquello, esto es parte del viaje. Los pones tú o las IA a las que dejes escribir.',
      project: 'Viaje a Lisboa',
      about: 'Proyecto',
      answers: 'responde a',
      part: 'parte de',
      derived: 'sale de',
    },
    reads: {
      title: ['Tu IA sigue', 'los enlaces.'],
      text: 'Busca por palabras y por significado, y sigue los enlaces hasta el resto. Cambia de IA: la memoria es la misma.',
      question: '¿Qué falta para lo de Lisboa?',
      found: 'Lo ha encontrado en',
      wait: 'Busca en Personal.knode',
      replies: [
        {
          ai: 'Claude',
          mark: 'claude',
          text: 'Reservar el hotel. Grace preguntó quién lo hacía y en la llamada dijiste que tú, esta semana.',
        },
        {
          ai: 'Codex',
          mark: 'codex',
          text: 'Solo el hotel. Le dijiste a Grace por teléfono que lo reservabas esta semana.',
        },
      ],
    },
    statement: [
      'Tus mensajes',
      { piece: 'message', after: ',' },
      'tu correo',
      { piece: 'mail', after: ',' },
      'la llamada del martes',
      { piece: 'call', after: ',' },
      'tus fotos',
      { piece: 'photo', after: ',' },
      'tus notas',
      { piece: 'note' },
      'y lo que contaste a tus IA',
      { piece: 'chat' },
      'viven juntos, en tu Mac. Cambia de IA y todo sigue ahí.',
    ],
    connect: {
      title: ['Conecta lo que', 'ya usas.'],
      text: 'Cada conexión la activas tú. Nada entra hasta que lo haces.',
      pick: 'Ver las conexiones que',
      every: 'Todas',
      hint: 'Toca una para ver qué trae y a qué se une.',
      ways: {
        live: {
          short: 'Entran solas',
          text: 'Las conectas una vez y se mantienen al día. Knode solo las lee.',
          card: 'Entra solo, únicamente para leer',
        },
        import: {
          short: 'Las traes tú',
          text: 'Importas un archivo o una carpeta con lo que ya tienes, cuando quieras.',
          card: 'Lo importas cuando quieras',
        },
        reads: {
          short: 'Leen',
          text: 'Leen tu archivo y escriben en él. Solo las que autorices y solo en los espacios que elijas.',
          card: 'Lee y escribe, si lo autorizas',
        },
      },
      becomes: 'En tu archivo, por ejemplo',
      asks: 'Cuando le preguntas, por ejemplo',
      owners: 'Los nombres y logotipos son de sus dueños. Knode no está afiliado a ellos.',
    },
    access: {
      title: ['Tú decides', 'quién lee qué.'],
      text: 'El trabajo por un lado y tu vida por otro. Un espacio cerrado es invisible: la IA no sabe que está ahí. Pruébalo.',
      others: 'Y cualquier otra IA que entienda MCP.',
      spaces: [
        {
          name: 'Trabajo',
          holds: 'El lanzamiento, el presupuesto',
          week: 'Lunes: el lanzamiento, a las 10:00.',
        },
        {
          name: 'Personal',
          holds: 'Tus amigos, el viaje a Lisboa',
          week: 'Viernes: cena con Grace. Lleva postre.',
        },
        {
          name: 'Salud',
          holds: 'Citas y resultados de pruebas',
          week: 'Jueves: dentista, a las 17:00.',
        },
      ],
      sees: 'Lo que ve *',
      nothing: 'Nada. Tiene cerrados todos los espacios.',
      question: '¿Qué tengo esta semana?',
      none: 'No encuentro nada de esta semana en lo que puedo leer.',
      note: 'Ejemplo con datos inventados. Los permisos se aplican a través de Knode. Un programa que pueda abrir todos tus archivos podría abrir el archivo directamente.',
    },
    leaves: {
      stay: {
        title: 'Se queda',
        text: 'En tu Mac, sin cuenta y sin servidores nuestros.',
        items: [
          'Tu memoria, en un archivo que es tuyo',
          'La búsqueda, por palabras y por significado',
          'Las transcripciones de reuniones y audios',
          'El historial de quién cambió qué',
        ],
      },
      go: {
        title: 'Sale',
        text: 'Porque tú lo permites.',
        items: [
          'Lo que lee una IA llega a la empresa que está detrás, igual que lo que le escribes',
          'Las conexiones que actives, como Gmail o Slack, hablan con sus propios servidores',
          'El modelo de búsqueda se descarga una vez, unos 490 MB',
        ],
      },
    },
    app: {
      text: 'En la app ves lo que hay en tu archivo. Léelo, corrígelo y deshaz lo que cambió una IA.',
      alt: 'La app de Knode con una nota abierta, Cena con Grace, y sus enlaces a una llamada y a un mensaje.',
      note: 'Una pantalla real de la app, con notas inventadas.',
    },
    start: {
      title: ['Lista en tres pasos.'],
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
      title: ['Gratis, abierto', 'y tuyo.'],
      text: 'La app no cuesta nada y su código es público. Las IA que uses las pagas aparte. Si Knode desaparece algún día, tu archivo se sigue abriendo: el formato está documentado y todo se exporta en Markdown.',
      links: [
        { label: 'Leer el código', href: 'https://github.com/knodemd/knode' },
        { label: 'Leer el formato .knode', href: 'https://github.com/knodemd/format' },
      ],
      also: 'También incluye',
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
          a: 'Sí. Importa tu historial de ChatGPT y activa el acceso remoto para que ChatGPT busque en los espacios que elijas mientras tu Mac esté encendido. Claude en la web y en el móvil funciona igual.',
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
          a: 'Lo cifra tu Mac si tienes FileVault activado. Knode no añade otro cifrado en el disco. Al sincronizar, todo sale ya cifrado.',
        },
        { q: '¿Cómo se pronuncia?', a: 'Como «noud». La k no suena.' },
      ],
    },
  },
}
