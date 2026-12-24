import type { Lang } from './home'

export const install: Record<
  Lang,
  {
    title: string[]
    lead: string
    waiting: { title: string; text: string; link: string }
    app: { title: string; text: string; brew: string; or: string; get: string; soon: string }
    cli: { title: string; text: string; brew: string; script: string; check: string }
    connect: {
      title: string
      text: string
      app: string
      one: string
      hand: string
      handText: string
    }
    more: { title: string; items: string[] }
    remove: { title: string; text: string }
    links: { label: string; href: string }[]
    copy: { copy: string; copied: string; selected: string }
  }
> = {
  en: {
    title: ['Install Knode'],
    lead: 'Most people only need the app. If you live in the terminal, the command does everything too.',
    waiting: {
      title: 'Not released yet',
      text: 'The first version is being finished. Nothing on this page installs until it is out.',
      link: 'Get notified on GitHub',
    },
    app: {
      title: 'The Mac app',
      text: 'See your memory, connect your AIs and choose what comes in. It brings the knode command inside.',
      brew: 'With Homebrew',
      or: 'Or download it',
      get: 'Download for Mac',
      soon: 'Available with the first release.',
    },
    cli: {
      title: 'Only the command',
      text: 'For macOS and Linux: the command, the MCP server for your AIs and the service that keeps your spaces open.',
      brew: 'With Homebrew',
      script: 'On Linux, without Homebrew',
      check: 'Check that it works',
    },
    connect: {
      title: 'Connect your AIs',
      text: 'In the app, open Agents and click Connect next to each one. The same from the terminal:',
      app: 'In the app',
      one: 'One command for each',
      hand: 'Or by hand, in any AI that speaks MCP',
      handText:
        'knode connect --list shows every AI that Knode can be added to and which ones are on your computer.',
    },
    more: {
      title: 'What you need',
      items: [
        'A Mac with macOS 26 or later, Apple silicon or Intel',
        'Or Linux on x86_64 or arm64, only for the command',
      ],
    },
    remove: {
      title: 'Remove it',
      text: 'Your memory is not deleted: your .knode files stay where you saved them.',
    },
    links: [
      { label: 'Every detail in the docs', href: '/docs/install' },
      { label: 'Release notes', href: '/changelog' },
      { label: 'The source', href: 'https://github.com/knodemd/knode' },
    ],
    copy: { copy: 'Copy', copied: 'Copied', selected: 'Selected' },
  },
  es: {
    title: ['Instala Knode'],
    lead: 'A la mayoría le basta con la app. Si vives en la terminal, el comando también lo hace todo.',
    waiting: {
      title: 'Todavía no ha salido',
      text: 'Estamos terminando la primera versión. Nada de esta página se instala hasta que salga.',
      link: 'Recibir un aviso en GitHub',
    },
    app: {
      title: 'La app para Mac',
      text: 'Mira tu memoria, conecta tus IA y elige qué entra. Lleva dentro el comando knode.',
      brew: 'Con Homebrew',
      or: 'O descárgala',
      get: 'Descargar para Mac',
      soon: 'Disponible con el primer lanzamiento.',
    },
    cli: {
      title: 'Solo el comando',
      text: 'Para macOS y Linux: el comando, el servidor MCP para tus IA y el servicio que mantiene abiertos tus espacios.',
      brew: 'Con Homebrew',
      script: 'En Linux, sin Homebrew',
      check: 'Comprueba que funciona',
    },
    connect: {
      title: 'Conecta tus IA',
      text: 'En la app, abre Agentes y pulsa Conectar junto a cada una. Lo mismo desde la terminal:',
      app: 'En la app',
      one: 'Un comando para cada una',
      hand: 'O a mano, en cualquier IA que hable MCP',
      handText:
        'knode connect --list enseña todas las IA a las que se puede añadir Knode y cuáles están en tu ordenador.',
    },
    more: {
      title: 'Qué necesitas',
      items: [
        'Un Mac con macOS 26 o posterior, con chip de Apple o Intel',
        'O Linux en x86_64 o arm64, solo para el comando',
      ],
    },
    remove: {
      title: 'Quitarlo',
      text: 'Tu memoria no se borra: tus archivos .knode se quedan donde los guardaste.',
    },
    links: [
      { label: 'Todos los detalles, en la documentación (en inglés)', href: '/docs/install' },
      { label: 'Notas de cada versión', href: '/changelog' },
      { label: 'El código', href: 'https://github.com/knodemd/knode' },
    ],
    copy: { copy: 'Copiar', copied: 'Copiado', selected: 'Seleccionado' },
  },
}
