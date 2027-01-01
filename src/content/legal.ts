// The privacy policy, the terms and the support page: knode.md/privacy, knode.md/terms and
// knode.md/support.
//
// Checked on 1 January 2027 against the GDPR (art. 13), the Spanish LSSI (art. 10), Google's User Data
// Policy and the rules of Slack for apps. No lawyer has read them. Before Knode charges for anything:
// - the LSSI asks for the postal address and the tax number of whoever offers a service for money;
// - the terms need the price, the right to withdraw within 14 days and how to cancel;
// - the LSSI (art. 27) asks for the steps, the language and how to correct mistakes before someone contracts;
// - organisations need a data processing agreement (GDPR art. 28);
// - the company that hosts Knode Cloud, and its country, go in "Who else handles it".

export const legalContact = 'oss@knode.md'
export const owner = 'Álvaro Carpintero'

export type LegalDoc = {
  title: [string, string]
  intro?: string
  updated: string
  body: string
}

export const privacy: LegalDoc = {
  title: ['Your data', 'stays yours.'],
  intro: 'Privacy policy',
  updated: '2027-01-01',
  body: `
## In short

- Your spaces are files on your devices. Knode needs no account.
- Your notes do not leave your devices unless you turn on sync, share something, connect an AI agent or open
  remote access.
- Knode does connect to the services you add, and downloads the models it uses. Section 10 lists every
  connection.
- What you sync is encrypted on your device first. Whoever runs the server cannot read your notes.
- Knode has no analytics, no telemetry and no ads. We do not sell personal data.

This summary does not replace the rest of the policy.

## 1. Who is responsible

${owner}, in Spain ("we"), is the controller of the personal data that this policy says we handle. Contact:
[${legalContact}](mailto:${legalContact}). We have not appointed a data protection officer, as the law does not require one for what we do.

This policy covers the Knode apps for Mac, iPhone, iPad and Apple Watch, the \`knode\` command, Knode Cloud and
the website knode.md.

## 2. What stays on your devices

We do not receive what is in this section, so we are not the controller of it. You decide what goes in and
who sees it.

- **Your spaces.** Notes, links, attachments, recordings and everything Knode brings in are written to
  \`.knode\` files in the places you choose. If another service syncs or backs up that place, its policy
  applies to the copy.
- **Secrets.** Sign-in tokens, the Telegram session, app passwords and the key of your sync account are kept
  in the keychain of the system or, where there is none, in a file that only your user can read.
- **Settings.** Which sources are on, what you excluded and where each one stopped.
- **A record of access.** When an AI agent asked for something, which agent, in which space and whether it was
  allowed.

Recordings are transcribed and summarised on the device, and the text in photos is read on it. All of it
stays until you delete it. A deleted note can be recovered until you erase it for good.

**If the space is synced,** erasing a note takes it out of Knode on your devices. The server or folder keeps its
encrypted changes until the owner deletes the space there, and someone who had the key of the space could
still open them.

## 3. Sources you connect

A source is off until you turn it on for a space. Knode reads from it only to write what it finds in that
space. You choose whether it starts today or brings in earlier items, and what to exclude. Disconnecting it
stops it and removes its token from the keychain when no space uses it. What it already wrote stays until
you delete it.

| Source | What Knode reads | What it cannot do |
|---|---|---|
| Gmail | Mail and labels, except Spam, Trash and the labels you exclude, with the permission \`gmail.readonly\` | Send, change or delete mail |
| Mail by IMAP | The folders you allow, with an app password | Knode sends and deletes nothing |
| Slack | The channels, private channels, direct and group messages you are in, and the names of members, with a user token that only reads | Post, edit or delete anything |
| Telegram | The chats you do not exclude. Secret chats are not available to apps | Knode sends nothing |
| Granola, Readwise | Your meetings or highlights, with a key you create there | Knode changes nothing |
| Apple Mail, Messages, WhatsApp for Mac, Voice Memos | Their files on your Mac, with the Full Disk Access you grant | Knode never changes the original |
| Calendar | The events of the calendars you pick, with the names of who was invited, and their addresses only if you turn that on | Knode never changes them |
| Photos | The albums you pick, with the date and the place of each photo. You can turn the place off, but the original file keeps its own | Knode never changes them |
| Contacts | Names, phone numbers and addresses, to show who wrote to you in Messages, if you allow it | Knode never changes them |
| Microphone, sound of your Mac, camera | Only when you record, take a photo or scan a code | |
| Files and AI conversations | What you import, and the conversations of the agents you choose to capture | |

Data from Google, Slack, Telegram and the rest goes straight from the service to your device. It does not
pass through us.

## 4. Google user data

Knode's use and transfer to any other app of information received from Google APIs will adhere to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements. In particular:

- **What Knode reads:** your Gmail address, and the messages you do not exclude, with their text, senders,
  recipients, dates, subjects and labels. It notes the names of attachments and does not download them.
- **What for:** to keep your mail in your space, index it on your device so that you can search it, and show it
  to you and to the agents you allow. Nothing else.
- **Where:** in your space and its search index, on your device, until you delete it. The sign-in token is in
  the keychain of the system.
- **Who receives it:** nobody, unless you let an AI agent read it, or sync or share the space. What you sync is
  encrypted before it leaves, and if the server is Knode Cloud we hold only the encrypted copy.
- **People:** nobody at Knode reads it. If you send us a message from it to get help, we read only what you
  send.
- We do not sell it, do not use it for advertising, and do not use it to decide on credit.
- We do not use it to train AI models, and do not give it to anyone for that.
- We will not use it in a new way until you agree to it in Knode.

If you let an AI agent read your mail, the company behind that agent receives what it reads. **Before you do,
check that your account there does not allow training with your content, and do not connect it if it does.**

To remove Knode's access, disconnect Gmail in every space, which also asks Google to end it, or go to
[myaccount.google.com/connections](https://myaccount.google.com/connections). To delete what Knode brought
in, delete those notes or the space.

## 5. Slack and Telegram data

- **What is collected and why:** what the table says, to find in your own memory what was said to you.
- **Where and for how long:** only in your space, on your devices, until you delete it. We keep no copy.
- **Received and not used:** Slack tells Knode the id of your workspace and of your user, which are kept to
  tell accounts apart.
- We do not use it to train AI models or to benefit any other organisation, and do not give it to anyone for
  that. Before you let an AI agent read it, check that your account there does not allow training with your
  content, and do not connect it if it does.
- **Requests** for access, transfer or deletion: [${legalContact}](mailto:${legalContact}). As we hold none of it, we will explain how to do it
  on your device.

**Connect a Slack workspace only if the organisation that runs it has authorised Knode to read, use and store its
data.** If you are not sure, ask its administrator first.

The same rules apply to your Telegram chats: they stay in your space, we do not receive them, and neither we nor
the agents you connect may train AI models with them.

## 6. AI agents and remote access

You can let AI agents, such as Claude or Codex, search and write in the spaces you choose. What an agent reads
goes to the company that runs it, under its terms and its policy. You can take its access away at any time,
but not what it already read.

With remote access, agents reach your computer through an address of Tailscale or another tunnel that you
set up. That company carries the connection under its own policy. We run no server in the middle.

## 7. Sync and sharing

Sync is off until you turn it on. You choose what carries your spaces:

- **iCloud:** your changes go, encrypted, to your own iCloud. Apple's policy applies. We have no access.
- **A folder, or a server of your own or of someone else:** whoever runs it is responsible for it.
- **Knode Cloud,** the server we run. It is not open to the public yet.

A Knode server **cannot read** the text of your notes, your attachments or the names of your spaces. It
**does handle**:

| Data | Why | For how long |
|---|---|---|
| The public key of your account and the name you give | To know you and show you to the people you share with | Until you delete the account |
| Your devices and when they connect | To bring each one up to date, and let you sign one out | Until you sign it out or delete the account |
| Who is or was in each space, their role and who invited them, signed | To let in only who should be, and let everyone check it | While the space is on the server |
| The encrypted data, its size, its times and who wrote it | To deliver it, and to apply the limits | While the space is on the server |
| The ids of a deleted space and of its members | So that their devices know that it is gone | While the service exists, as a device can come back at any time |
| Your network address | To answer, and to stop abuse | While it answers you. It is not written in a log in normal use |

**If you delete your account,** your name, devices, sessions, links and the spaces that only you are in are
deleted. In spaces you shared, your public key, your role and the encrypted changes you made stay while the space
exists, because the others need them to check its history.

What is deleted leaves the backups when they expire. Whoever you share a space with can read and copy it. A
**read-only link** shows its note to anyone who has the link, until it ends or you delete it.

You get into your account with your 24 recovery words, or from a device that is already connected. If you sync
through iCloud, the apps also keep the words in your iCloud Keychain, which Apple encrypts end to end. We never
receive them. If you lose the words and every connected device, we cannot recover the account.

## 8. This website and messages to us

| Data | Why | For how long |
|---|---|---|
| Technical data of each visit, such as the network address, which our providers receive | To serve and protect the site | What each provider says. We receive none of it in a form that identifies you |
| Your address and what you write to us | To answer you | Until it is settled, and up to one year more in case you write again |

The site sets no cookies and has no analytics or trackers. What you write in an issue on GitHub is public.

## 9. Why the law lets us

- **Contract** (GDPR art. 6.1.b): Knode Cloud, and answering when you ask for help with Knode.
- **Legitimate interest** (art. 6.1.f): keeping the site and the server safe, and answering other messages.
  You can object at any time.
- **Legal obligation** (art. 6.1.c): when a law makes us keep or give something.

To use Knode Cloud, the data in section 7 is necessary: without it there is no service. We take no automated
decisions about you and make no profiles.

## 10. Who else handles it

- **GitHub** hosts this website and the code.
- **Cloudflare** protects the website and forwards our mail.
- **Google** keeps our mailbox.

They are in the United States or may handle data there. The European Commission considers protection adequate
for companies in the EU-US Data Privacy Framework, and otherwise they use its standard contractual clauses.
See what each one says: [GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement),
[Cloudflare](https://www.cloudflare.com/privacypolicy/), [Google](https://policies.google.com/privacy).

We give data to no one else, unless a law or a court makes us. What we cannot read, we cannot give in a
readable form.

On its own, Knode also connects to huggingface.co to download the models for search and transcripts, to Apple
when the system downloads a language, and to GitHub or Homebrew when you install or update. When you import a web
address, it asks that site for the page. With remote access on, it may read the public document that identifies
an agent that asks to connect. Each service you connect receives what it needs to sign you in, such as your
phone number for Telegram. All of them see your network address, and none receives your notes from Knode.

## 11. Your rights

You can ask us for access to your data, to correct it, delete it, limit its use or take it elsewhere, and you
can object to its use. Write to [${legalContact}](mailto:${legalContact}). It is free, and we answer within one month. We may ask for what is
necessary to know that it is you.

What is on your devices you control yourself: read it, export it or delete it at any time.

You can complain to the [Spanish Data Protection Agency](https://www.aepd.es), or to the authority of the
country where you live.

## 12. Children

You must be at least 14, or older if your country asks for it. We do not knowingly handle the data of anyone
younger.

## 13. Security

Connections to Knode Cloud are encrypted, and what you sync is also encrypted end to end. To report a problem,
see [Security](https://github.com/knodemd/knode/security/policy). We will tell the authority of a breach within
72 hours unless it is unlikely to put anyone at risk, and we will tell you without delay if the risk to you is
high.

## 14. Changes

We will change this page when what we do changes, with the date above. If a change is important and we have a
way to tell you, we will. Earlier versions are in [the repository of the site](https://github.com/knodemd/web).
`,
}

export const terms: LegalDoc = {
  title: ['The terms,', 'in plain words.'],
  intro: 'Terms of use',
  updated: '2027-01-01',
  body: `
## 1. Who offers Knode, and what these terms cover

${owner}, in Spain ("we"), offers this website, the builds of Knode that we publish and Knode Cloud.
Contact: [${legalContact}](mailto:${legalContact}).

By using them you accept these terms. If you do not agree, do not use them. If you use Knode for an
organisation, you confirm that you may accept them for it.

## 2. The code has its own licence

The code of Knode is under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). That licence
says what you may do with the code, and these terms do not limit it. The name, the logo and the typefaces are
under the [Knode Brand License](https://github.com/knodemd/brand-license).

## 3. What you can expect

Knode is free on your devices and needs no account. Versions called beta or preview are for trying things
out: they can fail or change. Keep a backup of what matters to you.

## 4. What we ask of you

- Connect only accounts, workspaces and chats that you have a right to read, and follow the terms of each
  service and the rules of your organisation. Connect a Slack workspace only if the organisation that runs it
  has authorised it.
- Do not let an AI agent read what came from Google, Slack or Telegram if your account with that agent allows
  training with your content.
- Respect other people. Messages that others wrote, and recordings of them, are personal data. In many places
  you must tell people before you record them, or have their permission.
- Do not use Knode to break the law, to copy what you have no right to, or to get around the limits or the
  security of a service.
- Do not attack, overload or try to break into Knode Cloud, except as our
  [security policy](https://github.com/knodemd/knode/security/policy) allows.
- Use Knode's registered apps at Google, Slack and Telegram only through the builds we publish. If you build
  Knode yourself, register your own.

You must be at least 14, or older if your country asks for it.

## 5. Your content is yours

We claim no right over it. With Knode Cloud, you let us store, copy and deliver the encrypted data only as
needed to give you the service.

## 6. AI

Knode works with AI agents from other companies, and makes transcripts, summaries and search results with
models. **They can be wrong or incomplete.** Check what matters before you rely on it, and do not use it as the
only basis for a medical, legal or financial decision. You choose which agents read and write your memory, and
what they do is under the terms of whoever offers them.

## 7. Knode Cloud

It is not open to the public yet. When it is, these rules apply:

- **For personal use,** until we publish a data processing agreement for organisations.
- **Your recovery words** and your connected devices are the only ways into your account. If you lose all of
  them, nobody can recover what was on the server.
- **Limits.** Each account has limits of space and use, which will be shown to you.
- **Price.** Before you pay for anything you will see its price with taxes, how long it lasts and how to
  cancel. Nothing is charged without your agreement. If you are a consumer, you will have the rights the law
  gives you, such as withdrawing within 14 days where it applies.
- **Leaving.** You can stop at any time. Your notes stay on your devices. Before you delete a space or your
  account, let Knode download any file that is only on the server: it tells you if one is missing.
- **Suspension.** We may limit or close an account that breaks these terms or puts others at risk. Except in
  an emergency or when the law forbids it, we will tell you first and why.
- **End of the service.** If we close it, we will tell you at least 60 days before.

## 8. Services of others

Google, Slack, Telegram and the rest have their own terms, and can change or stop what they offer. A source
may stop working because of it. Knode is not affiliated with them, nor endorsed by them. Their names and marks
are theirs. Knode uses the Telegram API and is not an official Telegram app.

## 9. No warranty, and our liability

**If you are a consumer,** we answer for the damage we cause you as the law says, you keep all the rights it gives
you, including those on digital services that do not match what was agreed, and nothing in this section reduces
that.

**If you use Knode for a business or an organisation,** and as far as the law allows:

- Knode is offered as it is and as it is available, with no warranty that it has no errors, is never
  interrupted or suits a particular purpose;
- we are not liable for indirect damages, lost profits or lost data that a backup would have avoided;
- for anything else, our liability is limited to what you paid us in the 12 months before, or 50 euros if that
  is more.

Nothing here limits liability for intent or gross negligence, for death or injury, or any other that the law does
not let us limit.

## 10. Suggestions

If you send us an idea, we can use it without owing you anything. Code is contributed under the licence of its
repository.

## 11. Law and disputes

Spanish law applies. Write to us first: most things can be solved that way.

**If you are a consumer,** you can go to the courts of the place where you live, and we can only bring a claim
against you there. You also keep the protection of the law of your country. In any other case, the courts of Spain
decide.

## 12. The rest

If a part of these terms is not valid, the others stay. That we do not enforce something does not mean that we
give it up.

We may change these terms only because the law changes, for security, or because Knode adds, changes or stops a
feature. If you have a Knode Cloud account, we will tell you in the app or by another durable means at least 30
days before, and you can leave at no cost. A change does not apply to what happened before it. If someone else
takes over Knode, your rights stay the same, and if you are a consumer we will ask for your agreement where the
law requires it.

Earlier versions are in
[the repository of the site](https://github.com/knodemd/web).
`,
}

export const support: LegalDoc = {
  title: ['We are', 'here to help.'],
  updated: '2027-01-01',
  body: `
## Write to us

[${legalContact}](mailto:${legalContact}). You need no account of any kind. We answer within two working days, in English or Spanish.

Tell us what you did, what happened and what you expected, and the version: in the Mac app, **Knode > About
Knode**; in a terminal, \`knode --version\`. **Do not send notes, passwords, tokens or your recovery words.** We
will never ask for them.

## Before you write

- [The documentation](/docs) says how to install Knode, connect your AIs and bring in your notes.
- To disconnect a source such as Gmail or Slack: **Settings > Sources** in the Mac app, or
  \`knode sources disconnect <source>\`.
- To delete what a source brought in, delete its notes, or the whole space.

## Other ways

- [Report a problem or ask for something on GitHub](https://github.com/knodemd/knode/issues/new/choose). It is
  public.
- [Report a security problem in private](https://github.com/knodemd/knode/security/policy).
- Questions about your data: see [your rights](/privacy#11-your-rights).
`,
}
