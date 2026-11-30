/**
 * Build client.js from src/.
 *
 * The web module loader serves exactly one artifact per package, so the
 * modular sources are concatenated into a single classic script inside the
 * loader factory. Each src file is a normal ES module: this build strips the
 * leading `export ` keywords and keeps the declaration order below.
 *
 * Run: node build.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))

/** Declaration order matters: later modules use earlier declarations. */
const ORDER = [
  'config.js',
  'presets.js',
  'locales/en.js',
  'locales/zh.js',
  'locales/ru.js',
  'locales/ja.js',
  'schedule.js',
  'store.js',
  'ui.js',
  'plugin.js',
]

const LOCALES = ['en', 'zh', 'ru', 'ja']

const modules = ORDER.map((rel) => ({
  rel,
  source: readFileSync(join(root, 'src', rel), 'utf8'),
}))

const failures = []

/** The dialog prints VERSION so a stale window is obvious; keep it in step. */
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const config = modules.find((module) => module.rel === 'config.js')
const declared = config === undefined ? undefined : /export const VERSION = '([^']+)'/.exec(config.source)?.[1]
if (declared !== manifest.version) {
  failures.push(`src/config.js VERSION ${declared ?? '(missing)'} does not match package.json ${manifest.version}`)
}

/** Locale key parity: every dictionary must carry exactly the English keys. */
function dictionaryOf(source) {
  const match = /export const (en|zh|ru|ja) = \{([\s\S]*)\n\}/.exec(source)
  if (match === null) return undefined
  const keys = new Set([...match[2].matchAll(/'([^']+)':/g)].map((entry) => entry[1]))
  return { lang: match[1], keys }
}

const dictionaries = new Map()
for (const module of modules) {
  const dictionary = dictionaryOf(module.source)
  if (dictionary !== undefined) dictionaries.set(dictionary.lang, dictionary.keys)
}
const english = dictionaries.get('en')
if (english === undefined) throw new Error('build: English dictionary not found')
for (const lang of LOCALES) {
  const keys = dictionaries.get(lang)
  if (keys === undefined) { failures.push(`missing dictionary: ${lang}`); continue }
  for (const key of english) if (!keys.has(key)) failures.push(`${lang} lacks ${key}`)
  for (const key of keys) if (!english.has(key)) failures.push(`${lang} has unknown key ${key}`)
}
if (failures.length > 0) {
  console.error(failures.join('\n'))
  throw new Error(`build: locale parity failed (${failures.length})`)
}

const indent = (text) => text.split('\n').map((line) => (line === '' ? '' : `    ${line}`)).join('\n')
const body = modules.map((module) => module.source.replace(/^export /gm, '').trimEnd()).join('\n\n')

/** Every literal t('key') call must name a key the dictionaries carry. */
for (const match of body.matchAll(/\bt\('([A-Za-z0-9._]+)'/g)) {
  if (!english.has(match[1])) failures.push(`code uses a key no dictionary has: ${match[1]}`)
}
if (failures.length > 0) {
  console.error(failures.join('\n'))
  throw new Error(`build: checks failed (${failures.length})`)
}

const banner = `/**
 * Peak tariff badge — GENERATED FILE, do not edit.
 *
 * Sources live in src/: config.js, presets.js, locales/*.js, schedule.js,
 * store.js, ui.js and plugin.js. Rebuild with \`node build.mjs\`.
 * The loader serves one artifact per package, so the build concatenates the
 * modules inside the factory below; every module is a normal ES module and its
 * leading \`export \` keywords are stripped here.
 */`

const artifact = `${banner}
window.__ModuleLoader__.load({
  id: 'dsh-peak-tariff',
  factory(require) {
    const React = require('react')
    const h = React.createElement

${indent(body)}

    return { inject, apply }
  },
})
`

writeFileSync(join(root, 'client.js'), artifact, 'utf8')
console.log(`build: client.js from ${modules.length} modules, ${LOCALES.length} locales (${artifact.length} bytes)`)
