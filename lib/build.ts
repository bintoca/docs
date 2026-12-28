import fs from 'fs'
import path from 'path'
import { prerender } from './prerender'
import { mainCssName, mainJsName } from './assets'

const outDir = './public'
fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(outDir, { recursive: true })

prerender(outDir)

fs.copyFileSync('./assets/favicon.ico', path.join(outDir, 'favicon.ico'))
fs.copyFileSync('./assets/bintoca.svg', path.join(outDir, 'bintoca.svg'))
const wellKnownDir = path.join(outDir, '.well-known')
fs.mkdirSync(wellKnownDir, { recursive: true })
fs.copyFileSync('./assets/security.txt', path.join(wellKnownDir, 'security.txt'))
fs.copyFileSync('./assets/main.css', path.join(outDir, mainCssName.substring(1)))
fs.copyFileSync('./assets/main.js', path.join(outDir, mainJsName.substring(1)))

function copyDir(source: string, destination: string) {
    if (!fs.existsSync(source)) {
        return
    }
    fs.mkdirSync(destination, { recursive: true })
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
        const from = path.join(source, entry.name)
        const to = path.join(destination, entry.name)
        if (entry.isDirectory()) {
            copyDir(from, to)
        }
        else {
            fs.copyFileSync(from, to)
        }
    }
}

copyDir('./assets/blog', path.join(outDir, 'blog', 'assets'))
copyDir('./assets/dbuf', path.join(outDir, 'dbuf'))

if (fs.existsSync('./assets/sw.js')) {
    fs.copyFileSync('./assets/sw.js', path.join(outDir, 'sw.js'))
}
