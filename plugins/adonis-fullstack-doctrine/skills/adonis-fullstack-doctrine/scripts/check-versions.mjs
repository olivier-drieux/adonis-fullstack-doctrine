#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SKILL_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_ROOT = resolve(SKILL_ROOT, '..', '..')
const REPO_ROOT = resolve(PLUGIN_ROOT, '..', '..')

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'))
}

function firstChangelogVersion(file) {
  const match = /^##\s+(\d+\.\d+\.\d+)/m.exec(readFileSync(file, 'utf8'))
  return match?.[1] ?? null
}

function skillVersion(file) {
  const match = /metadata:\s*[\s\S]*?version:\s*["']?(\d+\.\d+\.\d+)/m.exec(readFileSync(file, 'utf8'))
  return match?.[1] ?? null
}

const versions = {
  'package.json': readJson(resolve(REPO_ROOT, 'package.json')).version,
  'plugin claude': readJson(resolve(PLUGIN_ROOT, '.claude-plugin', 'plugin.json')).version,
  'plugin codex': readJson(resolve(PLUGIN_ROOT, '.codex-plugin', 'plugin.json')).version,
  'changelog plugin': firstChangelogVersion(resolve(PLUGIN_ROOT, 'CHANGELOG.md')),
  'changelog racine': firstChangelogVersion(resolve(REPO_ROOT, 'CHANGELOG.md')),
  'SKILL.md': skillVersion(resolve(SKILL_ROOT, 'SKILL.md')),
  manifest: readJson(resolve(SKILL_ROOT, 'rules', 'manifest.json')).version,
}

const values = new Set(Object.values(versions))
for (const [name, value] of Object.entries(versions)) {
  console.log(`${name}: ${value ?? 'absente'}`)
}

if (values.size !== 1 || values.has(null)) {
  console.error('Versions incohérentes : elles doivent toutes être identiques.')
  process.exit(1)
}

console.log(`Versions cohérentes : ${[...values][0]}`)
