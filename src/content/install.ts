/** What a person says to an agent that can run commands; the page it reads is src/content/agents.md. */
export const ask = 'I want to use Knode. Read https://knode.md/agents.md and set it up for me.'

/** The same page says how to take it away without deleting the notes. */
export const askToRemove =
  'Remove Knode from this computer, as https://knode.md/agents.md says. Keep my notes.'

export const install = {
  agent: {
    title: 'Ask your agent',
    text: 'Paste this in Claude Code, Codex, Cursor, T3 Code or any agent that can run commands on your computer. It asks you a few questions and does the rest, without leaving the chat.',
    needs:
      'macOS or Linux. You approve what it installs. Afterwards, open a new session and ask it to remember something.',
  },
  app: {
    title: 'The Mac app',
    text: 'Connect your AIs, choose what comes in and see it all. The knode command is included.',
    needs: 'macOS 26 or later, Apple silicon or Intel. In English and Spanish.',
  },
  phone: {
    title: 'iPhone and iPad',
    text: 'Read, search, write and record, also from an Apple Watch. Turn on sync and it has the same spaces as your Mac.',
    needs: 'iOS 26 or later. For the watch, watchOS 26 or later.',
  },
  cli: {
    title: 'Only the command',
    text: 'For macOS and Linux. It includes the MCP server for your AIs and the service that keeps your spaces open.',
    needs: 'Linux on x86_64 or arm64.',
  },
}
