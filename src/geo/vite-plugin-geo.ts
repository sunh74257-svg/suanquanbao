import fs from 'fs'
import path from 'path'
import type { Plugin } from 'vite'
import {
  buildGeoHeadTags,
  buildGeoSummaryHtml,
  buildLlmsTxt,
} from './head'

function envFlag(name: string, fallback = false): boolean {
  const value = process.env[name]
  if (value === undefined) return fallback
  return value === 'true' || value === '1'
}

export function geoPlugin(): Plugin {
  let outDir = 'dist'
  let siteUrl = ''
  let allowIndexing = false

  const refreshEnv = () => {
    siteUrl = (process.env.VITE_SITE_URL ?? '').trim()
    allowIndexing = envFlag('VITE_ALLOW_INDEXING', false)
  }

  return {
    name: 'vite-plugin-geo',
    configResolved(config) {
      outDir = config.build.outDir
      refreshEnv()
    },
    configureServer(server) {
      refreshEnv()
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] === '/llms.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.end(buildLlmsTxt(siteUrl))
          return
        }
        next()
      })
    },
    transformIndexHtml(html) {
      refreshEnv()
      const headTags = buildGeoHeadTags({ siteUrl, allowIndexing })
      const summary = buildGeoSummaryHtml()

      let result = html.replace(/<html\s+lang="[^"]*"/, '<html lang="zh-CN"')

      result = result.replace(
        /<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>\s*<meta name="robots"[^>]*>/,
        headTags,
      )

      if (!result.includes('id="geo-summary"')) {
        result = result.replace(
          /(<body[^>]*>)([\s\S]*?)(<div id="root"><\/div>)/i,
          `$1\n      ${summary}\n      $3`,
        )
      }

      return result
    },
    closeBundle() {
      refreshEnv()
      const llmsPath = path.resolve(outDir, 'llms.txt')
      fs.mkdirSync(path.dirname(llmsPath), { recursive: true })
      fs.writeFileSync(llmsPath, buildLlmsTxt(siteUrl), 'utf-8')
    },
  }
}
