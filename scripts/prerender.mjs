import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../work/prerender/entry-server.js'

const url = new URL('../dist/index.html', import.meta.url)
const html = await readFile(url, 'utf8')
if (!html.includes('<!-- portfolio-app -->')) throw new Error('Missing application mount placeholder')
await writeFile(url, html.replace('<!-- portfolio-app -->', () => render()))
