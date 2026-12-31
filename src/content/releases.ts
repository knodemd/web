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

/** Whether there is a version to install. Until then no page offers a download. */
export const released = releases.some((r) => !r.prerelease)

/** Where the project is followed until the first version. */
export const repo = 'https://github.com/knodemd/knode'

/** Where the download is: the newest version. */
export const download =
  releases.find((r) => !r.prerelease)?.url ?? 'https://github.com/knodemd/knode/releases/latest'
