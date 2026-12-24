import { useState } from 'react'
import { startAccess } from '@/content/home'

/** What each AI of the example may read. The first screen and the table show the same access. */
export function useAccess() {
  const [access, setAccess] = useState(startAccess)
  const toggle = (ai: number, space: number) =>
    setAccess((now) =>
      now.map((row, a) => (a === ai ? row.map((v, s) => (s === space ? !v : v)) : row)),
    )
  return { access, toggle }
}
export type AccessState = ReturnType<typeof useAccess>
