#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { chmodSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const hook = join(repoRoot, '.githooks', 'pre-push')

if (!existsSync(hook)) {
  console.error('Hook pre-push introuvable.')
  process.exit(1)
}

chmodSync(hook, 0o755)
execFileSync('git', ['config', 'core.hooksPath', '.githooks'], {
  cwd: repoRoot,
  stdio: 'inherit',
})
console.log('Hooks installés : core.hooksPath=.githooks')
console.log('Le pre-push exécute pnpm check.')
