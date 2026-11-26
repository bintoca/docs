import { escapeHtml, getProps, getVFile } from './content'
import { blogIndexHtml, blogPager, blogPostMeta, feedPath, feedTitle, isBlogPostPath } from './blog'
import { mainCssName, mainJsName } from './assets'
import { isProductPath, productPager, productSidebar } from './nav'

export const html = (title: string, body: string, head = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><title>${escapeHtml(title)}</title><meta name="viewport" content="width=device-width, initial-scale=1" /><link rel="icon" href="/favicon.ico" /><link rel="alternate" type="application/rss+xml" title="${escapeHtml(feedTitle)}" href="${feedPath}"><link href="${mainCssName}" rel="stylesheet"><script defer src="${mainJsName}"></script>${head}</head>
<body><div class="page page-docs">
<header class="site-header site-header-bar"><a class="brand" href="/"><img class="brand-logo" src="/bintoca.svg" alt="bintoca" /><span class="brand-suffix">docs</span></a><nav class="header-actions" aria-label="Site"><a class="text-link" href="/blog">Blog</a><a class="text-link" href="https://bintoca.com">bintoca.com</a></nav></header>
<main class="shell">${body}</main>
<footer class="site-footer"><nav class="footer-columns" aria-label="Footer">
<div class="footer-column"><h2 class="footer-heading">Product</h2><ul class="footer-links"><li><a class="text-link" href="https://bintoca.com/pricing">Pricing</a></li></ul></div>
<div class="footer-column"><h2 class="footer-heading">Resources</h2><ul class="footer-links"><li><a class="text-link" href="/product">Documentation</a></li><li><a class="text-link" href="/blog">Blog</a></li><li><a class="text-link" href="/security">Security</a></li></ul></div>
<div class="footer-column"><h2 class="footer-heading">Legal</h2><ul class="footer-links"><li><a class="text-link" href="/policy/terms">Terms of Service</a></li><li><a class="text-link" href="/policy/privacy">Privacy Policy</a></li></ul></div>
<div class="footer-column"><h2 class="footer-heading">Social</h2><ul class="footer-links"><li><a class="text-link" href="https://github.com/bintoca">GitHub</a></li><li><a class="text-link" href="https://x.com/AlexTWorld">X</a></li></ul></div>
</nav><p class="footer-note">© ${new Date().getUTCFullYear()} THOMPSON'S WORLD LLC</p></footer>
</div></body></html>`
export const content = (c: string) => `<div class="content">${c}</div>`
const breadcrumb = (n: { text: string, path: string }[]) => `<nav class="bc" aria-label="Breadcrumb">${n.map(x => `<a href="${x.path}">${x.text}</a>`).join('')}</nav>`

function pageHead(title: string, description: string | undefined, urlPath: string) {
    const tags = [`<meta property="og:title" content="${escapeHtml(title)}"/>`]

    if (description) {
        tags.push(`<meta name="description" content="${escapeHtml(description)}"/>`)
        tags.push(`<meta property="og:description" content="${escapeHtml(description)}"/>`)
    }
    if (isBlogPostPath(urlPath)) {
        tags.push('<meta property="og:type" content="article"/>')
    }

    return tags.join('')
}

export function render(path: string, urlPath: string) {
    let up = urlPath
    const nav: { text: string, path: string }[] = []
    while (up) {
        up = up.substring(0, up.lastIndexOf('/'))
        const props = getProps('./content' + up + '/index.md')
        nav.unshift({ text: props.linkText || props.title, path: up ? up : '/' })
    }
    const vf = getVFile(path)
    const props = vf.data
    nav.push({ text: props.linkText || props.title, path: urlPath })

    let bodyContent = vf.contents as string
    if (urlPath === '/blog') {
        bodyContent += blogIndexHtml()
    }
    else if (isBlogPostPath(urlPath)) {
        bodyContent = blogPostMeta(urlPath) + bodyContent + blogPager(urlPath)
    }

    const breadcrumbHtml = urlPath != '/' ? breadcrumb(nav) : ''
    const body = content(breadcrumbHtml + bodyContent)
    const head = pageHead(props.title, props.description, urlPath)

    if (isProductPath(urlPath)) {
        return html(props.title, `<div class="docs-layout">${productSidebar(urlPath)}<div class="docs-body">${body}${productPager(urlPath)}</div></div>`, head)
    }
    return html(props.title, body, head)
}
