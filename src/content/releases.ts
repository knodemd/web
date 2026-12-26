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

/** Where the download is: the newest version. */
export const download =
  releases.find((r) => !r.prerelease)?.url ?? 'https://github.com/knodemd/knode/releases/latest'
