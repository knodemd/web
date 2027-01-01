// What the generated pages say about themselves to a search engine.

const escapes = { '&': '&amp;', '"': '&quot;', '<': '&lt;' }

/** Text that goes inside an attribute or a title. */
export const escape = (text) => text.replace(/[&"<]/g, (c) => escapes[c])

/** A paragraph of Markdown as plain text: a link leaves its words, and what is in brackets goes. */
export const plain = (md) =>
  md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`[\]]/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ([,.])(?=\s|$)/g, '$1')
    .trim()

/** A search engine cuts a title at about 60 characters: a long one goes without the name of the site. */
export const titled = (title, site) =>
  `${title} - ${site}`.length > 60 ? title : `${title} - ${site}`

/** Links to the pages of the site with their last slash, the address each one answers at. Without it
 *  every click is a redirect. */
export const slashed = (html, pages) =>
  html.replace(/(\shref="\/)([a-z0-9/-]+)(?=["#])/g, (all, start, page) =>
    pages.has(page) ? `${start}${page}/` : all,
  )
