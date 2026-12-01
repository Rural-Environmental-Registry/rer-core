import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const i18nDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const frontendDir = join(i18nDir, '../../frontend')

/** Âncoras de resolução: dependência local dos scripts, depois o node_modules do frontend. */
const anchors = [
  join(i18nDir, 'package.json'),
  join(frontendDir, 'node_modules/pofile/package.json'),
  join(frontendDir, 'node_modules/vue3-gettext/package.json'),
]

export function loadPofile() {
  for (const anchor of anchors) {
    if (!existsSync(anchor)) continue
    try {
      return createRequire(pathToFileURL(anchor).href)('pofile')
    } catch (error) {
      if (error?.code !== 'MODULE_NOT_FOUND') throw error
    }
  }

  throw new Error('Módulo pofile não encontrado. Rode: cd scripts/i18n && npm ci')
}
