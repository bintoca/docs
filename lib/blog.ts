import fs from 'fs'
import path from 'path'
import { escapeHtml, getProps, Props } from './content'

export const blogDir = './content/blog'
export const feedPath = '/blog/feed.xml'
export const feedTitle = 'bintoca blog'
export const siteUrl = 'https://docs.bintoca.com'

const defaultAuthor = 'Alex Thompson'
const defaultDescription = 'Notes on building and running bintoca.'

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export type Post = {
    slug: string
    mdFile: string
    urlPath: string
    title: string
    date: string
    description: string
    tags: string[]
    author: string
}

export function isDraft(props: { draft?: boolean }) {
    return props.draft === true && process.env.BLOG_DRAFTS !== '1'
}

export function isBlogPostPath(urlPath: string) {
    return urlPath.startsWith('/blog/')
}

function normalizeDate(value: unknown) {
    if (typeof value === 'string') {
        return value
    }
    if (value instanceof Date) {
        return value.toISOString().substring(0, 10)
    }
    return ''
}

function formatDate(date: string) {
    const [year, month, day] = date.split('-')
    return `${months[Number(month) - 1]} ${Number(day)}, ${year}`
}

function toPost(slug: string, mdFile: string, props: Props): Post {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(`${mdFile}: file name must be a lowercase kebab-case slug`)
    }
    if (typeof props.title !== 'string' || props.title.trim() === '') {
        throw new Error(`${mdFile}: title is required`)
    }
    const date = normalizeDate(props.date)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(`${mdFile}: date must be a quoted "YYYY-MM-DD" string`)
    }
    const parsedDate = new Date(date + 'T00:00:00Z')
    if (isNaN(parsedDate.getTime()) || parsedDate.toISOString().substring(0, 10) !== date) {
        throw new Error(`${mdFile}: date "${date}" is not a valid calendar date`)
    }
    if (typeof props.description !== 'string' || props.description.trim() === '') {
        throw new Error(`${mdFile}: description is required`)
    }
    if (props.tags !== undefined && (!Array.isArray(props.tags) || props.tags.some(tag => typeof tag !== 'string'))) {
        throw new Error(`${mdFile}: tags must be an array of strings`)
    }

    return {
        slug,
        mdFile,
        urlPath: '/blog/' + slug,
        title: props.title.trim(),
        date,
        description: props.description.trim(),
        tags: props.tags === undefined ? [] : props.tags.map(tag => tag.trim()).filter(tag => tag !== ''),
        author: typeof props.author === 'string' && props.author.trim() !== '' ? props.author.trim() : defaultAuthor,
    }
}

export function getPosts(): Post[] {
    const posts: Post[] = []

    for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith('.md')) {
            continue
        }
        if (entry.name === 'index.md' || entry.name.startsWith('_')) {
            continue
        }
        const slug = entry.name.substring(0, entry.name.length - 3)
        const mdFile = path.join(blogDir, entry.name)
        const props = getProps(mdFile)
        if (isDraft(props)) {
            continue
        }
        posts.push(toPost(slug, mdFile, props))
    }

    posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
    return posts
}

function tagList(tags: string[]) {
    if (tags.length === 0) {
        return ''
    }
    return `<ul class="blog-tags">${tags.map(tag => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>`
}

export function blogIndexHtml() {
    const posts = getPosts()

    if (posts.length === 0) {
        return '<p class="blog-empty">No posts yet.</p>'
    }

    const items = posts.map(post => `<li class="blog-item"><h2><a href="${escapeHtml(post.urlPath)}">${escapeHtml(post.title)}</a></h2><p class="blog-meta"><time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time></p><p class="blog-summary">${escapeHtml(post.description)}</p>${tagList(post.tags)}</li>`)
    return `<ul class="blog-list">${items.join('')}</ul>`
}

export function blogPostMeta(urlPath: string) {
    const post = getPosts().find(candidate => candidate.urlPath === urlPath)

    if (post === undefined) {
        return ''
    }

    const byline = [`<time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>`]
    if (post.author) {
        byline.push(`<span>${escapeHtml(post.author)}</span>`)
    }

    return `<header class="blog-post-header"><p class="blog-meta">${byline.join(' &middot; ')}</p>${tagList(post.tags)}</header>`
}

export function blogPager(urlPath: string) {
    const posts = getPosts()
    const index = posts.findIndex(post => post.urlPath === urlPath)

    if (index === -1) {
        return ''
    }

    // Newest first, so the previous entry is newer and the next entry is older.
    const newer = posts[index - 1]
    const older = posts[index + 1]

    if (newer === undefined && older === undefined) {
        return ''
    }

    const olderLink = older === undefined
        ? '<span></span>'
        : `<a class="docs-pager-link" href="${escapeHtml(older.urlPath)}"><span class="docs-pager-label">Older post</span>${escapeHtml(older.title)}</a>`
    const newerLink = newer === undefined
        ? ''
        : `<a class="docs-pager-link docs-pager-next" href="${escapeHtml(newer.urlPath)}"><span class="docs-pager-label">Newer post</span>${escapeHtml(newer.title)}</a>`

    return `<nav class="docs-pager" aria-label="Blog posts">${olderLink}${newerLink}</nav>`
}

function escapeXml(value: string) {
    return String(value).replace(
        /[&<>"']/g,
        character =>
            ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&apos;',
            })[character] as string,
    )
}

export function feedXml() {
    const info = getProps(path.join(blogDir, 'index.md'))
    const posts = getPosts()
    const lastBuildDate = posts.length === 0
        ? new Date().toUTCString()
        : new Date(posts[0].date + 'T00:00:00Z').toUTCString()
    const items = posts.map(post => {
        const url = siteUrl + post.urlPath
        const categories = post.tags.map(tag => `<category>${escapeXml(tag)}</category>`).join('')
        return `<item><title>${escapeXml(post.title)}</title><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><pubDate>${new Date(post.date + 'T00:00:00Z').toUTCString()}</pubDate><description>${escapeXml(post.description)}</description>${categories}</item>`
    }).join('')

    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(info.title || feedTitle)}</title><link>${siteUrl}/blog</link><description>${escapeXml(info.description || defaultDescription)}</description><language>en</language><lastBuildDate>${lastBuildDate}</lastBuildDate><atom:link href="${siteUrl}${feedPath}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`
}
