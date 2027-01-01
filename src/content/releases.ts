import data from './releases.json'

export type Release = {
  tag: string
  name: string
  date: string
  url: string
  prerelease: boolean
  body: string
}

export const releases = data as Release[]

/** Whether there is a stable version. Until then no page offers the app or Homebrew. */
export const released = releases.some((r) => !r.prerelease)

/** Whether only a beta of the command is out: it has an installer, and nothing else does. */
export const beta = !released && releases.length > 0

/** Where the project is followed until the first version. */
export const repo = 'https://github.com/knodemd/knode'

/** Where the download is: the newest version. */
export const download =
  releases.find((r) => !r.prerelease)?.url ?? 'https://github.com/knodemd/knode/releases/latest'
