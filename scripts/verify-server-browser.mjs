import { createServer } from 'vite';
import { chromium } from 'playwright-core';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { createApp } from '../server/app.js';
import { hashPassword } from '../server/auth.js';
import { runProductFlow } from './browser-product-flow.mjs';

const chrome = process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = await mkdtemp(join(tmpdir(), 'food-flow-browser-'));
const password = 'Browser-test-password-2026';
const api = createApp({ filename: join(profile, 'browser.sqlite'), serveStatic: false });
const apiServer = api.app.listen(0, '127.0.0.1');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let server;
let browser;
let passed = false;

async function until(action, label) {
  for (let attempt = 0; attempt < 300; attempt++) {
    if (await action()) return;
    await delay(100);
  }
  throw new Error('Tempo excedido: ' + label);
}

try {
  for (const [id, role] of [['15152018', 'recepcao'], ['01510041', 'garcom'], ['00589510', 'cozinha']]) {
    api.db.prepare('INSERT INTO users VALUES(?,?,?)').run(id, hashPassword(password), role);
  }
  await once(apiServer, 'listening');
  server = await createServer({
    server: {
      host: '127.0.0.1',
      port: 0,
      proxy: { '/api': { target: 'http://127.0.0.1:' + apiServer.address().port } },
    },
  });
  await server.listen();
  const base = 'http://127.0.0.1:' + server.httpServer.address().port;
  browser = await chromium.launch({ executablePath: chrome, timeout: 15000 });

  async function tab(path) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + path);
    const session = await context.newCDPSession(page);
    return { page, errors, call: (method, params) => session.send(method, params) };
  }
  const evaluate = ({ page }, expression) => page.evaluate(expression);
  const text = async ({ page }, expected) => {
    await page.getByText(expected, { exact: false }).first().waitFor({ state: 'visible', timeout: 30000 });
  };
  const click = ({ page }, selector) => page.locator(selector).first().click();
  async function fill({ page }, selector, value) {
    const field = page.locator(selector);
    if (await field.evaluate(element => element.tagName === 'SELECT')) {
      await field.selectOption(value);
    } else {
      await field.fill(value);
    }
  }
  async function login(view, registration) {
    await text(view, 'Acesso por matrícula');
    await fill(view, '#staff-registration', registration);
    await fill(view, '#staff-password', password);
    await Promise.all([
      view.page.waitForEvent('framenavigated', { timeout: 15000 }),
      click(view, '.staff-login button'),
    ]);
  }
  await runProductFlow({ tab, text, fill, click, evaluate, until, api, profile, base, login });
  passed = true;
} finally {
  await browser?.close();
  await server?.close();
  await new Promise(resolve => apiServer.close(resolve));
  api.close();
  if (passed) await rm(join(profile, 'browser.sqlite'), { force: true });
}
