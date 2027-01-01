import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { agentsPage, docPage, llms } from './agents.mjs'

const template = readFileSync(new URL('../src/content/agents.md', import.meta.url), 'utf8')
const page = {
  slug: 'mcp',
  title: 'Agents and MCP',
  summary: 'One memory.',
  body: 'See [Install](/docs/install#linux), [all](/docs) and [it](https://example.com/docs/x).',
}

test('without a version, agents build it and are never sent to a download', () => {
  const text = agentsPage(template, false)
  assert.match(text, /cargo build --release/)
  assert.doesNotMatch(text, /install\.sh/)
  assert.doesNotMatch(text, /\{\{/)
})

test('with a version, agents use the installer', () => {
  const text = agentsPage(template, true)
  assert.match(text, /knode\.md\/install\.sh/)
  assert.doesNotMatch(text, /cargo|no published version|\{\{/)
})

test('a part that is missing stops the build', () => {
  assert.throws(() => agentsPage('{{nothing}}', true), /nothing/)
})

test('the docs in Markdown link to Markdown, and say when there is no version', () => {
  const text = docPage(page, false)
  assert.match(text, /\(https:\/\/knode\.md\/docs\/install\.md#linux\)/)
  assert.match(text, /\(https:\/\/knode\.md\/docs\/index\.md\)/)
  assert.match(text, /\(https:\/\/example\.com\/docs\/x\)/)
  assert.match(text, /no published version/)
  assert.doesNotMatch(docPage(page, true), /no published version/)
})

test('llms.txt leads to the setup and to every page of the docs', () => {
  const text = llms({ pages: [{ slug: '', title: 'Docs', summary: '' }, page] }, true)
  assert.match(text, /knode\.md\/agents\.md/)
  assert.match(text, /knode\.md\/docs\/mcp\.md\): One memory\./)
})

test('the agent settles whether to keep conversations before it connects or saves anything', () => {
  for (const released of [true, false]) {
    const page = agentsPage(template, released)
    const capture = page.indexOf('knode spaces capture')
    assert.ok(capture > page.indexOf('knode init'))
    assert.ok(capture < page.indexOf('knode connect <agent>'))
    assert.ok(capture < page.indexOf('knode import'))
  }
})

test('the server is not offered before its code is public', () => {
  const page = { slug: 'your-own-server', title: 'Your own server', body: 'Steps' }
  assert.match(docPage(page, false), /cannot be installed yet/)
  assert.doesNotMatch(docPage(page, false), /agents\.md/)
  assert.doesNotMatch(docPage(page, true), /cannot be installed/)
})
