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

/** Whether there is a version anyone can download. */
export const released = releases.length > 0
