import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { addresses, changed, key, prints } from './indexnow.mjs'

const page = (text, build) =>
  `<head>\n    <script type="module" src="/assets/static-${build}.js"></script></head><p>${text}</p>`

test('only pages that are new or say something else', () => {
  const urls = addresses(
    '<url><loc>a</loc></url>\n<url><loc>b</loc></url>\n<url><loc>c</loc></url>',
  )
  const before = { a: page('same', 1), b: page('before', 1) }
  const after = { a: page('same', 2), b: page('after', 2), c: page('new', 2) }
  const now = prints(urls, (url) => after[url])
  assert.deepEqual(
    changed(
      now,
      prints(['a', 'b'], (url) => before[url]),
    ),
    ['b', 'c'],
  )
  assert.deepEqual(changed(now, now), [])
})

test('the site has the file that proves the key', () => {
  assert.equal(readFileSync(new URL(`../public/${key}.txt`, import.meta.url), 'utf8'), key)
})
