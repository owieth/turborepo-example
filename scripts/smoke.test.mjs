import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, describe, it } from 'node:test';

const STARTUP_TIMEOUT_MS = 60_000;
const runningServers = new Set();

function headingText(html) {
  const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
  return heading.replace(/<[^>]*>/g, '').trim();
}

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
  { app: 'web', indexPath: '/' },
  { app: 'docs', indexPath: '/docs' },
];

for (const { app, indexPath } of APPS) {
  describe(app, { timeout: STARTUP_TIMEOUT_MS }, () => {
    let server;
    let url;

    before(
      async () => {
        server = spawn(
          'pnpm',
          ['--filter', `@repo/${app}`, 'start', '--port', '0'],
          {
            detached: true,
            stdio: ['ignore', 'pipe', 'inherit'],
          },
        );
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
      assert.notEqual(headingText(await response.text()), '');
    });

    it('leads from the root address to the index page', async () => {
      const response = await fetch(url);
      assert.equal(response.status, 200);
      assert.equal(new URL(response.url).pathname, indexPath);
    });

    it('serves its favicon and share image', async () => {
      const page = await (await fetch(new URL(indexPath, url))).text();
      const image = page.match(/property="og:image" content="([^"]+)"/)?.[1];
      assert.ok(image, 'The page has no share image');

      for (const path of ['/favicon.ico', new URL(image).pathname]) {
        const response = await fetch(new URL(path, url));
        assert.equal(response.status, 200, path);
        assert.match(response.headers.get('content-type'), /^image\//, path);
      }
    });

    if (app === 'docs') {
      it('finds pages through the search', async () => {
        const response = await fetch(new URL('/api/search?query=vercel', url));
        assert.equal(response.status, 200);
        const results = await response.json();
        assert.ok(results.some(result => result.url === '/docs/deployment'));
      });

      it('finds commands and words with a typo', async () => {
        for (const [query, page] of [
          ['ui:add', '/docs/ui-components'],
          ['deplyo', '/docs/deployment'],
        ]) {
          const response = await fetch(
            new URL(`/api/search?query=${query}`, url),
          );
          const results = await response.json();
          assert.ok(
            results.some(result => result.url === page),
            query,
          );
        }
      });

      it('ignores an unsupported search mode', async () => {
        const response = await fetch(
          new URL('/api/search?query=vercel&mode=vector', url),
        );
        assert.equal(response.status, 200);
      });

      it('answers unknown pages with 404', async () => {
        for (const path of ['/docs/index', '/docs/unknown']) {
          const response = await fetch(new URL(path, url));
          assert.equal(response.status, 404, path);
        }
      });
    }
  });
}
