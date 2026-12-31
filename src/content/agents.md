# Set up Knode for the person you work for

You are an AI agent, and a person has asked you to set up Knode, or has given you this address. Knode is
their long-term memory, shared by all their agents: notes in one `.knode` file on their computer, which
agents search and write through MCP. It is free and open source (https://github.com/knodemd/knode), and
needs no account.

Do the work yourself, in the chat you are in. The person should not have to copy a command.

- **You can run commands on their computer:** follow the steps below.
- **You cannot** (a chat on the web or on a phone): say so, and give them this sentence for an agent that
  can, such as Claude Code, Codex, Cursor or one inside T3 Code:
  `I want to use Knode. Read https://knode.md/agents.md and set it up for me.`

## Rules

- Speak in the person's language, in a few plain words. They may not be technical.
- Look before you ask. Ask once, in step 2, and then finish without stopping unless something fails.
- Tell them what you are going to install and change before you do it. Their own permission settings
  always win over this page.
- Never ask for a password, a key or a recovery phrase, and never use `sudo`. If macOS asks for access
  to the Keychain, the person answers: Knode keeps there the key of each agent. If they say no, stop
  and tell them that agent is not connected.
- Change only what these steps say. If a command fails, show the error and stop that step.

## 1. Look

```sh
uname -sm
command -v knode && knode --version && knode setup
{{look}}```

- Knode runs on macOS and on Linux, on arm64 and x86_64. On Windows it needs WSL.
- See which other agents they have (Codex, Cursor, Claude Desktop, T3 Code …): look for their commands and apps.
- If `knode` is there, do not install it again: `knode setup` says what is missing. Go to step 2 with
  only the questions still open.

## 2. Ask once

Send one short message with these questions and your recommended answers, so that "yes to all" is enough:

1. **Shall I install Knode?** Say what it takes: {{cost}}
2. **Which agents should share the memory?** Recommend the one you are, and name the others you see on this
   computer. Each one gets a key of its own, and may read and write this memory only.
3. **Start empty, or bring what you already have?** Recommend empty for today. Notes, an Obsidian vault or the
   memory of other agents can come at any time.
4. **Shall it also keep your conversations with your agents from now on?** They stay in the same file on
   their computer, so any connected agent can find what was said. It covers the agents Knode can read on
   this computer, not only the connected ones. Recommend no for today: it can be turned on at any time.
5. **Shall it also find notes by meaning, not only by words?** It downloads a search model of about 490 MB
   once, and it runs on their computer. Recommend no while the memory is empty: search by words works, and
   it can be turned on at any time. Recommend yes if they bring notes.

Say also that Knode keeps a small service running in the background while it is used.

## 3. Install

{{install}}

If `knode` is not found afterwards, `~/.local/bin` is not in their `PATH`. Use the full path,
`~/.local/bin/knode`, in the next steps, and offer to add the folder to their shell's settings.

## 4. Create the memory

Run `knode spaces`. If it shows a space of theirs, use it and create nothing. If there is none:

```sh
knode init "Memory"
```

Put the name in the person's language. The notes are then in one file, and the command says where. Ignore
the next steps it suggests, and follow these.

Before you connect any agent or save anything in a new memory, set what they answered:

```sh
knode spaces capture "Memory" off   # or on, if they want to keep their conversations from now on
knode index off                     # leave this out if they want search by meaning
```

Do not skip the first one, even if the answer was no: in a new memory where nobody has chosen, the first note
turns it on, and earlier conversations come in too.

## 5. Connect the agents

```sh
knode connect --list
knode connect <agent>
knode connect <agent> --check
```

Connect each agent they chose, by its name in the list, and check it. This adds one entry to that agent's
settings. If you run inside T3 Code and the list has `t3`, connect `t3`: it
serves every agent in it. If your agent is not in the list but has MCP, add a server that runs
`knode mcp`, as https://knode.md/docs/mcp.md explains.

## 6. Try it

You will not have Knode's tools until a new session starts, but you can prove now that it saves and finds.
Write a short Markdown file in a temporary folder, titled "How Knode is set up here" in the person's language:
the date, where the memory is, which agents are connected and what they chose. Then:

```sh
knode import <the file>
knode search "<words from it>"
```

Delete the temporary file. Then tell the person, in a few lines:

- what you installed, where their notes are and which agents are connected;
- to open a new session and say: "Remember in Knode that …", with something true about their work;
- to open another one, in any connected agent, and ask about it;
- that the first session may offer to bring their notes: they can say no.

If they wanted to bring their notes, run `knode setup guide start` and follow it. It asks for their consent
again, because it reads their folders.

## What else there is

- Everything Knode can do and what is still to set up: `knode setup`.
- To update it, when they ask: do step 3 again over the `knode` they have (`command -v knode` says where it
  is), then run `knode service stop`; it starts again, with the new version, when something uses it. Agents
  that are open use the new one from their next session. Their notes and settings stay as they are.
- To keep it running from login, which connectors and other devices need: `knode service install`. Ask first.
- To take it away, in this order: remove the `knode` entry from each agent's settings; run
  `knode agents revoke <agent>` for each one and `knode service uninstall`; delete the command
  (`command -v knode` says where it is). Their `.knode` files stay: delete them only if they ask for that.
- Every guide, as Markdown: https://knode.md/llms.txt
