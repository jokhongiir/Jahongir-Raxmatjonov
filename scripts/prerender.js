import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { build } from 'vite'

// Compile the same JSX and asset imports as the browser build.
await build({
  build: {
    ssr: 'src/App.jsx',
    outDir: 'dist-ssr',
    copyPublicDir: false,
  },
})
const { default: App } = await import('../dist-ssr/App.js')
const html = await readFile('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('Missing React root in dist/index.html')
const markup = renderToString(createElement(App))
await writeFile('dist/index.html', html.replace(root, () => `<div id="root">${markup}</div>`))
