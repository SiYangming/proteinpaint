import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const root = path.resolve(import.meta.dirname, '..')
const nodeBinDir = path.join(root, '.runtime/bin')
const env = { ...process.env }
if (fs.existsSync(path.join(nodeBinDir, 'node'))) {
	env.PATH = `${nodeBinDir}:${path.join(root, 'node_modules/.bin')}:${env.PATH || ''}`
} else {
	env.PATH = `${path.join(root, 'node_modules/.bin')}:${env.PATH || ''}`
}

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm'

function run(label, cmd, args, options = {}) {
	const started = Date.now()
	console.log(`\n[build:local] ${label} ...`)
	const result = spawnSync(cmd, args, {
		cwd: options.cwd || root,
		env: { ...env, ...options.env },
		stdio: 'inherit'
	})
	if (result.error) throw result.error
	if (result.status !== 0) {
		console.error(`[build:local] ${label} failed with exit code ${result.status}`)
		process.exit(result.status || 1)
	}
	console.log(`[build:local] ${label} done in ${Date.now() - started}ms`)
}

function pathExists(p) {
	try {
		fs.lstatSync(p)
		return true
	} catch {
		return false
	}
}

function syncDir(source, target, label) {
	if (!fs.existsSync(source)) {
		throw new Error(`missing ${label} output directory: ${source}`)
	}
	if (pathExists(target)) fs.rmSync(target, { recursive: true, force: true })
	fs.mkdirSync(path.dirname(target), { recursive: true })
	fs.cpSync(source, target, { recursive: true, preserveTimestamps: true })
	const files = []
	const walk = dir => {
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, entry.name)
			if (entry.isDirectory()) walk(full)
			else if (entry.isFile()) files.push(full)
		}
	}
	walk(target)
	console.log(`[build:local] synced ${label}: ${target} (${files.length} files)`)
}

run('client build', npmCmd, ['run', 'build', '-w', '@sjcrh/proteinpaint-client'], {
	env: { ENV: 'prod' }
})

console.log('\n[build:local] front webpack build ...')
const started = Date.now()
const webpackBin = path.join(root, 'node_modules/webpack/bin/webpack.js')
const frontOut = path.join(root, 'front/public/bin')
if (pathExists(frontOut)) fs.rmSync(frontOut, { recursive: true, force: true })
const wpResult = spawnSync(
	process.execPath,
	[webpackBin, '--config', path.join(root, 'front/webpack.config.js')],
	{
		cwd: path.join(root, 'front'),
		env: { ...env, NODE_ENV: 'production' },
		stdio: 'inherit'
	}
)
if (wpResult.error) throw wpResult.error
if (wpResult.status !== 0) {
	console.error(`[build:local] front webpack build failed with exit code ${wpResult.status}`)
	process.exit(wpResult.status || 1)
}
console.log(`[build:local] front webpack build done in ${Date.now() - started}ms`)

syncDir(path.join(root, 'front/public/bin'), path.join(root, 'public/bin'), 'front bundle')

run('server build', npmCmd, ['run', 'build', '--workspace=@sjcrh/proteinpaint-server'], {
	cwd: root
})

console.log('\n[build:local] all local bundles are up to date')
