import type { PieceId } from '@/content/home'

// The six pieces are cut from the Knode symbol: on its 25 x 10 grid of cells, each one takes some
// cells, and together they fill it exactly. Points go clockwise, in cells.
export type Point = [number, number]
type Shape = { x: number; y: number; w: number; h: number; path: string }

const cuts: Record<PieceId, Point[]> = {
  message: [
    [0, 0],
    [6, 0],
    [6, 4],
    [2, 4],
    [2, 5],
    [0, 5],
  ],
  photo: [
    [6, 0],
    [10, 0],
    [10, 4],
    [6, 4],
  ],
  call: [
    [10, 3],
    [15, 3],
    [15, 7],
    [6, 7],
    [6, 4],
    [10, 4],
  ],
  chat: [
    [2, 4],
    [6, 4],
    [6, 7],
    [10, 7],
    [10, 10],
    [0, 10],
    [0, 5],
    [2, 5],
  ],
  mail: [
    [15, 0],
    [25, 0],
    [25, 4],
    [17, 4],
    [17, 5],
    [15, 5],
  ],
  note: [
    [15, 5],
    [17, 5],
    [17, 6],
    [25, 6],
    [25, 10],
    [15, 10],
  ],
}

const SEAM = 0.05
const n = (v: number) => String(Math.round(v * 1000) / 1000)

/** Square cells, every corner rounded: outer and inner corners alike, as in the symbol. */
export function outline(points: Point[]) {
  const at = (i: number) => points[(i + points.length) % points.length]!
  const dir = (a: Point, b: Point): Point => [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])]
  // Pull every side in by the seam, so neighbours do not touch.
  const inner = points.map((p, i): Point => {
    const a = dir(at(i - 1), p)
    const b = dir(p, at(i + 1))
    return [p[0] - (a[1] + b[1]) * SEAM, p[1] + (a[0] + b[0]) * SEAM]
  })
  let d = ''
  inner.forEach((p, i) => {
    const before = inner[(i - 1 + inner.length) % inner.length]!
    const after = inner[(i + 1) % inner.length]!
    const long = (q: Point) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])
    const r = Math.min(0.8, long(before) / 2, long(after) / 2)
    const a = dir(before, p)
    const b = dir(p, after)
    const turn = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0
    d += `${i ? 'L' : 'M'}${n(p[0] - a[0] * r)} ${n(p[1] - a[1] * r)}`
    d += `A${n(r)} ${n(r)} 0 0 ${turn} ${n(p[0] + b[0] * r)} ${n(p[1] + b[1] * r)}`
  })
  return d + 'Z'
}

export const PIECES = Object.keys(cuts) as PieceId[]

export const shapes = Object.fromEntries(
  PIECES.map((id): [PieceId, Shape] => {
    const xs = cuts[id].map((p) => p[0])
    const ys = cuts[id].map((p) => p[1])
    const x = Math.min(...xs)
    const y = Math.min(...ys)
    const local = cuts[id].map(([a, b]): Point => [a - x, b - y])
    return [id, { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y, path: outline(local) }]
  }),
) as Record<PieceId, Shape>
