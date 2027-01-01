import assert from 'node:assert/strict'
import test from 'node:test'
import { escape, plain, slashed, titled } from './text.mjs'

test('a quote does not end the description', () => {
  assert.equal(escape('It said "No AI" & <b>'), 'It said &quot;No AI&quot; &amp; &lt;b>')
})

test('a link leaves its words, also inside brackets', () => {
  assert.equal(
    plain('Sync ([remote access](/docs/remote-access)) and [teams](/docs/teams) fit together.'),
    'Sync and teams fit together.',
  )
})

test('a name that starts with a dot keeps its space', () => {
  assert.equal(plain('A space is a `.knode` file , always .'), 'A space is a .knode file, always.')
})

test('a long title goes without the name of the site', () => {
  assert.equal(titled('Install', 'Knode Docs'), 'Install - Knode Docs')
  assert.equal(titled('x'.repeat(55), 'Knode Docs'), 'x'.repeat(55))
})

test('only the pages of the site get the last slash', () => {
  const pages = new Set(['docs', 'docs/install'])
  assert.equal(
    slashed(
      '<a href="/docs/install#mac"> <a href="/docs"> <a href="/docs/"> <a href="/docs/install.md"> <a href="/icon-192.png">',
      pages,
    ),
    '<a href="/docs/install/#mac"> <a href="/docs/"> <a href="/docs/"> <a href="/docs/install.md"> <a href="/icon-192.png">',
  )
})
