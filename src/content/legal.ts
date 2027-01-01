// The privacy policy and the terms of knode.md/privacy and knode.md/terms.
//
// `reviewed` turns true, and the draft notice goes, once a lawyer has read both. To settle there:
// - `address`: GDPR art. 13 asks for a way to reach the controller. It is filled in only then.
// - Whether the terms need more for consumers, and the notice that LSSI art. 10 asks of a site.
// - Hosting of Knode Cloud, its company and its country, before it opens.
// - That what an AI agent reads is accepted by Google's review as something the person chose.
// - The date in `updated`.

export const legalContact = 'oss@knode.md'
export const owner = 'Álvaro Carpintero'
/** The postal address, or nothing until the review ends. */
export const address = ''

const who = address ? `${owner}, ${address}` : owner

export type LegalDoc = {
  title: [string, string]
  updated: string
  reviewed: boolean
  body: string
}

export const privacy: LegalDoc = {
  title: ['Your data', 'stays yours.'],
  updated: '2027-01-01',
  reviewed: false,
  body: `
## The short version

- Your spaces are files on your devices. You can use Knode with no account.
- Nothing leaves your devices by itself. It does when you turn on sync, share something, connect an AI
  agent or open remote access.
- What you sync is encrypted on your device first. Whoever runs the server cannot read your notes.
- Knode has no analytics, no telemetry and no ads, and sells nothing about you.

This policy covers the Knode apps for Mac, iPhone, iPad and Apple Watch, the \`knode\` command, Knode
Cloud and this website. Knode is open source: you can check what is written here in
[its code](https://github.com/knodemd/knode).

## Who is responsible

${who}, in Spain, is responsible for the personal data this policy says we handle. Write to
[${legalContact}](mailto:${legalContact}).

We are not responsible for what stays on your devices or goes from them to services you choose: we do
not receive it.

## What stays on your devices

- **Your spaces.** Notes, links, attachments, recordings and everything Knode brings in are written to
  \`.knode\` files in the places you choose. If that is a folder another service syncs or backs up, the
  policy of that service applies to the copy.
- **Secrets.** Sign-in tokens, the Telegram session, app passwords and the key of your sync account are
  kept in the system's keychain, or in a file only your user can read where there is none.
- **Settings.** Which sources are on, what you excluded and where each one stopped.

Recordings are written down and summarised on the device, and photos are read on it.

Knode keeps all this until you delete it. A deleted note can be recovered until you erase it for good.

## Sources you connect

A source is off until you switch it on for a space. Once on, it brings in what is new, and you can
exclude any chat, channel, label or folder; an excluded one is not read again. When you connect a
source you choose whether it starts from today or brings in the history it has. Pausing or
disconnecting a source stops it; disconnecting also removes its token from the keychain. What it
already wrote stays in your space until you delete it.

- **Gmail, with Sign in with Google.** Knode asks Google for one permission:
  \`https://www.googleapis.com/auth/gmail.readonly\`, to read your mail and its labels. It cannot
  send, change or delete mail. It reads every label except Spam, Trash and the ones you exclude,
  and writes each mail thread into your space as a note. The sign-in uses Google's flow for
  desktop apps: Google sends Knode a token on your device, and Knode keeps it in the keychain.
- **Mail by IMAP.** With an app password you create at your mail provider, Knode reads the
  folders you allow from the IMAP server. The app password is kept in the keychain.
- **Slack.** Knode is installed in your workspace as an app with a user token and read-only
  permissions: the history and list of the channels, private channels, direct messages and group
  messages you are in (\`channels:history\`, \`groups:history\`, \`im:history\`, \`mpim:history\`,
  \`channels:read\`, \`groups:read\`, \`im:read\`, \`mpim:read\`), and the names of the members of the
  workspace (\`users:read\`). It cannot post, edit or delete anything.
- **Telegram.** Knode signs in to your account with the official Telegram API, using your phone
  number, the code Telegram sends you and, if you set one, your password. It reads the chats you do
  not exclude. Secret chats are not available through the API and are not read. You can end
  Knode's session at any time in Telegram, under Settings > Devices.
- **Granola and Readwise.** With a key you create there, Knode reads your meetings or your highlights.
- **Sources on your devices.** Apple Mail, Messages, WhatsApp for Mac and Voice Memos are read from
  their files on your Mac, with the Full Disk Access you grant; your calendars and the photo albums
  you pick, with the permission macOS asks you for. None needs an account with Knode. Knode never
  changes the original.
- **Imports and agent conversations.** Files and exports you import, and the conversations of the
  AI coding agents you tell Knode to capture, are read from your device.

## Google user data

Knode's use and transfer to any other app of information received from Google APIs will adhere
to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements. In particular:

- Knode uses your Gmail data only to bring your mail into your Knode space on your device, the
  feature you switched on, and to show it to you and to the tools you choose.
- Knode does not transfer it to anyone, except when you yourself pass it on: for example, when an
  AI agent you connected to Knode reads your memory (see below), or when you share or sync a space.
- Knode does not use it for advertising, does not sell it, and does not use it to build or train
  AI or machine-learning models, Knode's or anyone else's.
- Nobody at Knode reads your mail. Knode's maintainers have no access to it: it never reaches
  them in a form they can read.

## AI agents you connect

Knode can give the AI agents you set up (for example through its MCP server) access to your
memory, so they can search and read your notes. What an agent reads is sent by that agent to its
provider and handled under that provider's terms and privacy policy, not Knode's. You choose which
agents to connect and which spaces they can reach, and you can disconnect them at any time.

If you open **remote access**, agents reach your computer through an address of Tailscale or another
tunnel that you set up. That company handles the connection under its own policy. Knode has no server in
the middle.

## Sync and sharing

Sync is off until you turn it on, and you choose what carries your spaces.

- **iCloud.** The apps keep your changes, encrypted, in your own iCloud. Apple's policy applies. We have
  no access to it.
- **A folder or a server of your own, or of someone else.** Whoever runs it handles what is below. If that
  is not us, ask them.
- **Knode Cloud,** the server we run. It is not open to the public yet.

A Knode server **cannot read** the text of your notes, your attachments or the names of your spaces. It
**does keep**, because it needs it to work:

- the public key of your account and the name you give, which the people you share with see;
- your devices, and when they connect;
- which accounts are in each space, with what role, and who invited whom;
- the sizes and times of what you sync, and the encrypted data itself;
- your network address, for as long as it takes to answer and to limit abuse. It is not written in a log
  by default.

We use it only to give you the service, keep it safe and answer you: the contract with you, and our
legitimate interest in its security (GDPR art. 6.1.b and f). It is kept while your account uses it, and
copies in backups end when those backups do.

People you share a space with can read and copy what is in it. A **read-only link** shows its note to
whoever has the link, until it ends or you delete it.

The 24 recovery words are your account. We do not have them and cannot give them back to you.

## When Knode uses the network

Knode connects only to:

- what you connect or turn on: your sources, your sync, your tunnel;
- huggingface.co, to download the models for search by meaning, for better transcripts and for telling
  voices apart, when you turn them on or they are first needed;
- Apple, when the system downloads a language for its speech recognition;
- GitHub and Homebrew, when you install or update Knode with them;
- a web page, when you ask Knode to import it.

None of these requests carries your notes to us. Each service sees your network address, under its own
policy.

## This website

knode.md is hosted by GitHub Pages and reaches you through Cloudflare. Both handle the technical data of
each visit, such as your network address, to serve and protect the site, and may do so outside the
European Union with the safeguards in their terms:
[GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement),
[Cloudflare](https://www.cloudflare.com/privacypolicy/). We set no cookies, and use no analytics or
trackers.

If you write to us, we use your address and message only to answer you, and delete them when they are no
longer needed. Mail reaches us through Cloudflare and Google. What you write in an issue is public on
GitHub.

## Your rights

You can read, export, change or delete everything on your devices yourself. To end what a service allows
Knode:

- Google: [myaccount.google.com/connections](https://myaccount.google.com/connections)
- Slack: remove Knode from your account or your workspace
- Telegram: **Settings > Devices**

For what we do handle, you can ask for access, correction, deletion, a copy to take elsewhere, or that we
limit or stop using it, at [${legalContact}](mailto:${legalContact}). We answer within a month. If you
are not satisfied, you can complain to the
[Spanish Data Protection Agency](https://www.aepd.es) or the authority of your country.

## Children

Knode is not meant for children under 14.

## Changes

We update this page when what Knode does with data changes, with the date above. Its history is public in
[the site's repository](https://github.com/knodemd/web).
`,
}

export const terms: LegalDoc = {
  title: ['The terms,', 'in plain words.'],
  updated: '2027-01-01',
  reviewed: false,
  body: `
## What these terms cover

They cover this website, the builds of Knode we publish and Knode Cloud, all offered by ${who}, in Spain.
Write to [${legalContact}](mailto:${legalContact}).

The code of Knode is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0):
that licence, not these terms, says what you may do with the code. The name, the logo and the typefaces are
under the [Knode Brand License](https://github.com/knodemd/brand-license). How we handle data is in the
[privacy policy](/privacy).

## Using Knode

- Knode is free to use on your devices and needs no account.
- Connect only accounts, workspaces and chats you are allowed to read, and follow the terms of each
  service and the rules of your organisation.
- Messages of other people that you bring in, and recordings you make, are your responsibility. In many
  places you must tell people before you record them, or ask them.
- You choose which AI agents read or write your memory. Check what they write, and what you let them
  reach.
- Knode's registered apps at Google, Slack and Telegram are for the builds we publish. If you build Knode
  yourself, use your own.
- Do not use Knode to break the law, to get around the limits or the security of a service, or to read data
  you have no right to.

## Knode Cloud

- It is not open to the public yet. Before it costs anything, its price and how to cancel will be shown to
  you, and nothing is charged without your agreement.
- What you store is yours. You let us keep and pass on the encrypted data only to give you the service.
- Your 24 recovery words are the only way into your account. If you lose them and every device, nobody can
  recover what was on the server.
- We may limit or close an account that puts the service or others at risk, and will tell you why when the
  law allows it.
- If we end the service, we will tell you in advance, so your devices, which have a full copy, can move to
  another.

## Services of others

Gmail, Slack, Telegram and the rest are run by their own companies, under their own terms. They can change
or stop what they offer, and a connector can stop working. Knode is not affiliated with any of them.

## No warranty

Knode is offered as it is. Keep backups of what matters to you. As far as the law allows, we give no
warranties and are not liable for damages from its use, as sections 7 and 8 of the Apache License say for
the code. Nothing here limits liability that the law does not let us limit, or the rights you have as a
consumer.

## Law

Spanish law applies. If you are a consumer, you keep the protection of the law of the country where you
live, and can go to its courts.

## Changes

We may update these terms, with the date above. If a change affects a service you pay for, we will tell you
before it applies. Their history is public in
[the site's repository](https://github.com/knodemd/web).
`,
}
