import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, describe, it } from 'node:test';

const STARTUP_TIMEOUT_MS = 60_000;
const runningServers = new Set();

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    for (const server of runningServers) process.kill(-server.pid);
    process.exit(1);
  });
}

function waitForUrl(server) {
  return new Promise((resolve, reject) => {
    let output = '';
    server.stdout.on('data', chunk => {
      output += chunk;
      const url = output.match(/http:\/\/localhost:\d+/)?.[0];
      if (url) resolve(url);
    });
    server.once('error', reject);
    server.once('exit', () =>
      reject(new Error(`Server exited before it was ready:\n${output}`)),
    );
  });
}

const APPS = [
  { app: 'web', indexPath: '/', heading: /<h1[^>]*>\s*The smallest Next\.js/ },
  { app: 'docs', indexPath: '/docs', heading: /<h1[^>]*>\s*Turborepo/ },
];

for (const { app, indexPath, heading } of APPS) {
  describe(app, { timeout: STARTUP_TIMEOUT_MS }, () => {
    let server;
    let url;

    before(
      async () => {
        server = spawn('pnpm', ['--filter', app, 'start', '--port', '0'], {
          detached: true,
          stdio: ['ignore', 'pipe', 'inherit'],
        });
        runningServers.add(server);
        server.once('exit', () => runningServers.delete(server));
        url = await waitForUrl(server);
      },
      { timeout: STARTUP_TIMEOUT_MS },
    );

    after(async () => {
      if (!runningServers.has(server)) return;
      process.kill(-server.pid);
      await once(server, 'exit');
    });

    it('serves a prerendered index page', async () => {
      const response = await fetch(new URL(indexPath, url));
      assert.equal(response.status, 200);
      assert.ok(response.headers.has('x-nextjs-prerender'));
      assert.match(await response.text(), heading);
    });

    it('leads from the root address to the index page', async () => {
      const response = await fetch(url);
      assert.equal(response.status, 200);
      assert.equal(new URL(response.url).pathname, indexPath);
    });

    if (app === 'docs') {
      it('serves the search index', async () => {
        const response = await fetch(new URL('/_pagefind/pagefind.js', url));
        assert.equal(response.status, 200);
      });
    }
  });
}
