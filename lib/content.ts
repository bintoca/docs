import unified from 'unified'
import markdown from 'remark-parse'
import remark2rehype from 'remark-rehype'
import htmlStr from 'rehype-stringify'
import gfm from 'remark-gfm'
import slug from 'rehype-slug'
import link from 'rehype-autolink-headings'
import front from 'remark-frontmatter'
import frontExt from 'remark-extract-frontmatter'
import * as toml from '@iarna/toml'
import { VFile } from 'vfile'
import fs from 'fs'

export type Props = {
    title: string
    linkText?: string
    date?: string
    description?: string
    tags?: string[]
    draft?: boolean
    author?: string
}

export type VFileData = VFile & { data: Props }

export function getVFile(path: string): VFileData {
    return unified().use(markdown).use(gfm).use(front, ['toml']).use(frontExt, { toml: toml.parse }).use(remark2rehype).use(slug).use(link).use(htmlStr).processSync({ path, contents: fs.readFileSync(path) }) as VFileData
}

const propsCache: { [key: string]: Props } = {}

export function getProps(path: string) {
    if (!propsCache[path]) {
        propsCache[path] = getVFile(path).data
    }
    return propsCache[path]
}

export function escapeHtml(value: string) {
    return String(value).replace(
        /[&<>"']/g,
        character =>
            ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
            })[character] as string,
    )
}
