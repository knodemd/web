// Draws the two textures of the home page, both made of the brand's own cells: `field`, the quiet
// grid behind every section, and `edge`, the row of cells in which one section comes up over the
// one before. Both repeat without a seam. Run it only to change them: node scripts/cells.mjs
import { writeFileSync } from 'node:fs'

// The same numbers every time, so the files do not change on their own.
function dice(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}
const n = (v) => String(Math.round(v * 1000) / 1000)

/** Cells joined into one outline: outer and inner corners rounded alike, as in the symbol. */
function joined(on, w, h, open = false, r = 0.34) {
  const has = (x, y) => y >= 0 && y < h && on[y][(x + w) % w]
  let d = ''
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [up, right, down, left] = [
        has(x, y - 1),
        has(x + 1, y),
        (open && y === h - 1) || has(x, y + 1),
        has(x - 1, y),
      ]
      if (on[y][x]) {
        const [a, b, c, e] = [up || left, up || right, down || right, down || left].map((f) =>
          f ? 0 : r,
        )
        const arc = (q, dx, dy) => (q ? `a${q} ${q} 0 0 1 ${n(dx * q)} ${n(dy * q)}` : '')
        // A hair of overlap, so joined cells never show a line between them.
        d += `M${n(x + a)} ${y}H${n(x + 1 - b)}${arc(b, 1, 1)}V${n(y + 1 - c)}${arc(c, -1, 1)}H${n(x + e)}${arc(e, -1, -1)}V${n(y + a)}${arc(a, 1, -1)}Z`
        if (right)
          d += `M${n(x + 0.98)} ${n(y + (up && has(x + 1, y - 1) ? -0.02 : 0))}h.04V${y + 1}h-.04Z`
        if (down && y < h - 1) d += `M${x} ${n(y + 0.98)}h1v.04h-1Z`
      } else {
        // An empty cell held by two joined sides gets its corner filled.
        if (up && left && has(x - 1, y - 1)) d += `M${x} ${y}h${r}a${r} ${r} 0 0 0 ${-r} ${r}Z`
        if (up && right && has(x + 1, y - 1))
          d += `M${x + 1} ${y}v${r}a${r} ${r} 0 0 0 ${-r} ${-r}Z`
        if (down && left && ((open && y === h - 1) || has(x - 1, y + 1)))
          d += `M${x} ${y + 1}v${-r}a${r} ${r} 0 0 0 ${r} ${r}Z`
        if (down && right && ((open && y === h - 1) || has(x + 1, y + 1)))
          d += `M${x + 1} ${y + 1}h${-r}a${r} ${r} 0 0 0 ${r} ${-r}Z`
      }
    }
  return d
}

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 28}" height="${h * 28}">${body}</svg>\n`

{
  const [W, H] = [48, 5]
  const roll = dice(41)
  const on = Array.from({ length: H }, () => Array(W).fill(false))
  let level = 2
  for (let x = 0; x < W; ) {
    const run = 1 + Math.floor(roll() * 4)
    let next = Math.floor(roll() * 4)
    if (next === level) next = (next + 1) % 4
    level = next
    for (let i = 0; i < run && x < W; i++, x++)
      for (let y = H - 1 - level; y < H; y++) on[y][x] = true
  }
  // A few cells ahead of the rest.
  for (let i = 0; i < 9; i++) {
    const x = Math.floor(roll() * W)
    const tops = [x - 1, x, x + 1].map((c) => on.findIndex((row) => row[(c + W) % W]))
    const y = Math.min(...tops) - 2
    if (y >= 0) on[y][x] = true
  }
  writeFileSync('public/assets/cells/edge.svg', svg(W, H, `<path d="${joined(on, W, H, true)}"/>`))
}
{
  // Alone, a cell is only a small mark. A few are whole, and some of those are joined to others,
  // the way notes are.
  const [W, H] = [36, 24]
  const roll = dice(23)
  const on = Array.from({ length: H }, () => Array(W).fill(false))
  const groups = [
    [[0, 0]],
    [[0, 0]],
    [
      [0, 0],
      [1, 0],
    ],
    [
      [0, 0],
      [0, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
    ],
  ]
  // Kept clear of the border, so no group is cut where the tile repeats.
  const free = (x, y) => {
    for (let v = y - 1; v <= y + 1; v++)
      for (let u = x - 1; u <= x + 1; u++) if (on[v]?.[u]) return false
    return x >= 0 && y >= 0 && x < W && y < H - 1
  }
  for (let i = 0; i < 90; i++) {
    const group = groups[Math.floor(roll() * groups.length)]
    const [x, y] = [Math.floor(roll() * (W - 3)) + 1, Math.floor(roll() * (H - 3)) + 1]
    if (group.every(([a, b]) => free(x + a, y + b)))
      for (const [a, b] of group) on[y + b][x + a] = true
  }
  let dots = ''
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!on[y][x]) dots += `M${x}.5 ${y}.5h0`
  // The last row stays empty, so nothing is taken as joined to what comes after it.
  const cells = joined(on, W, H)
  writeFileSync(
    'public/assets/cells/field.svg',
    svg(
      W,
      H,
      `<path d="${dots}" stroke="#000" stroke-width=".14" stroke-linecap="round"/><path opacity=".5" d="${cells}"/>`,
    ),
  )
}
