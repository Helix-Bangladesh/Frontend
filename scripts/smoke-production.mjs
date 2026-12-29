#!/usr/bin/env node
/**
 * Helix production smoke test.
 *
 * Default mode is read-only: health, catalogue counts, sitemap integrity, soft
 * 404 detection, manifest, admin login page reachability, plus browser H1 and
 * add-to-cart checks when Playwright is available.
 *
 * Mutating checks are opt-in:
 *   SMOKE_ALLOW_WRITES=1  places one guest COD test order through the real UI
 *   SMOKE_ADMIN_EMAIL + SMOKE_ADMIN_PASSWORD (+ optional SMOKE_ADMIN_OTP)
 *                         signs in on the admin page (OTP must be supplied from
 *                         the admin inbox; the script never reads email)
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';

const BASE = (process.env.SMOKE_BASE_URL || 'https://helixbangladesh.com').replace(/\/+$/, '');
const API = (process.env.SMOKE_API_URL || 'https://api.helixbangladesh.com/api').replace(/\/+$/, '');
const ADMIN = (process.env.SMOKE_ADMIN_URL || 'https://admin.helixbangladesh.com').replace(/\/+$/, '');
const ALLOW_WRITES = process.env.SMOKE_ALLOW_WRITES === '1';
const results = [];

function record(name, ok, detail = '', skipped = false) {
  results.push({ name, ok: ok ? true : false, detail, skipped });
  const icon = skipped ? 'SKIP' : ok ? 'PASS' : 'FAIL';
  console.log(`${icon}  ${name}${detail ? ` — ${detail}` : ''}`);
}

async function request(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 20000);
  try {
    return await fetch(url, { ...options, redirect: 'follow', signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function checkJson(name, url, validate) {
  try {
    const res = await request(url);
    if (!res.ok) return record(name, false, `HTTP ${res.status}`);
    const body = await res.json();
    const outcome = validate(body);
    record(name, outcome.ok, outcome.detail);
    return body;
  } catch (error) {
    record(name, false, error instanceof Error ? error.message : String(error));
    return null;
  }
}

const arrayOf = (body, key) => Array.isArray(body?.[key]) ? body[key] : Array.isArray(body) ? body : [];
const countOf = (body, listKey, totalKey) => {
  const list = arrayOf(body, listKey);
  const total = Number(body?.[totalKey] ?? body?.count ?? list.length);
  return { list, total };
};

async function loadPlaywright() {
  // Normal project/CI resolution (playwright installed next to the repo).
  try {
    const mod = createRequire(import.meta.url)('playwright');
    const chromium = mod.chromium || mod.default?.chromium;
    if (chromium) return chromium;
  } catch {
    // fall through to explicit local paths
  }

  const paths = [process.env.PLAYWRIGHT_MODULE_PATH, '/Users/apple/.local/lib/node_modules/'].filter(Boolean);
  for (const path of paths) {
    try {
      if (path.startsWith('/') && !existsSync(path)) continue;
      const req = createRequire(path.endsWith('/') ? `${path}__placeholder__.js` : path);
      const mod = req('playwright');
      const chromium = mod.chromium || mod.default?.chromium;
      if (chromium) return chromium;
    } catch {
      // try the next resolution path
    }
  }
  return null;
}

async function launchBrowser(chromium) {
  const channel = process.env.SMOKE_BROWSER_CHANNEL;
  const attempts = channel ? [{ channel, headless: true }] : [{ headless: true }, { channel: 'msedge', headless: true }];
  let lastError;
  for (const options of attempts) {
    try {
      return await chromium.launch(options);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function runBrowserChecks(productUrls) {
  const chromium = await loadPlaywright();
  if (!chromium) {
    record('browser: product H1 and add-to-cart', false, 'Playwright is not installed; run npm install --no-save playwright', true);
    return;
  }

  let browser;
  try {
    browser = await launchBrowser(chromium);
  } catch (error) {
    record('browser launch', false, error instanceof Error ? error.message : String(error));
    return;
  }

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const configuredLimit = Number(process.env.SMOKE_MAX_BROWSER_PRODUCTS);
    const urls = Number.isFinite(configuredLimit) && configuredLimit > 0
      ? productUrls.slice(0, configuredLimit)
      : productUrls;

    if (urls.length === 0) {
      record('browser: product H1', false, 'No product URLs to verify because the catalogue/sitemap has none');
    } else {
      let failed = 0;
      let firstFailure = '';
      let cartTested = false;

      for (const url of urls) {
        try {
          await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
          await page.locator('h1').first().waitFor({ state: 'visible', timeout: 15000 });
          await page.waitForTimeout(500);
          const heading = (await page.locator('h1').first().innerText()).replace(/\s+/g, ' ').trim();
          const bad = !heading || /product not found|could not load product|something went wrong/i.test(heading);
          if (bad) {
            failed += 1;
            firstFailure ||= `${url} rendered "${heading || 'empty h1'}"`;
            continue;
          }

          if (!cartTested) {
            const addButton = page.getByRole('button', { name: /add to cart|pre-order|buy now/i }).first();
            if ((await addButton.count()) > 0 && await addButton.isEnabled()) {
              await addButton.click();
              await page.waitForFunction(() => {
                try {
                  const raw = window.localStorage.getItem('toocki-cart');
                  return raw ? JSON.parse(raw)?.state?.items?.length > 0 : false;
                } catch {
                  return false;
                }
              }, { timeout: 8000 });
              cartTested = true;
              record('browser: add-to-cart', true, `${new URL(url).pathname} added an item to the cart`);

              if (ALLOW_WRITES) {
                await runCodCheckout(page);
              }
            }
          }
        } catch (error) {
          failed += 1;
          firstFailure ||= `${url}: ${error instanceof Error ? error.message.slice(0, 120) : String(error)}`;
        }
      }

      record('browser: product H1', failed === 0, `${urls.length - failed}/${urls.length} product pages rendered a real product heading${firstFailure ? `; ${firstFailure}` : ''}`);
      if (!cartTested) record('browser: add-to-cart', false, 'No enabled Add to Cart button found on the checked product pages');
    }

    await context.close();
  } finally {
    await browser.close();
  }
}

async function runCodCheckout(page) {
  try {
    await page.goto(`${BASE}/checkout`, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.locator('#name').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('#name').fill(process.env.SMOKE_CUSTOMER_NAME || 'Helix Smoke Test');
    await page.locator('#phone').fill(process.env.SMOKE_CUSTOMER_PHONE || '01712345678');
    await page.locator('#address').fill(process.env.SMOKE_CUSTOMER_ADDRESS || 'House 1, Road 1, Smoke Test Address');

    for (const placeholder of ['Select division', 'Select district', 'Select area / thana']) {
      const trigger = page.getByText(placeholder, { exact: true }).first();
      await trigger.click();
      const option = page.getByRole('option').first();
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
      await page.waitForTimeout(400);
    }

    const placeOrder = page.getByRole('button', { name: /place order/i }).last();
    await placeOrder.waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForFunction(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.some((button) => /place order/i.test(button.textContent || '') && !button.disabled);
    }, { timeout: 20000 });
    await placeOrder.click();
    await page.waitForURL(/\/order-success\//, { timeout: 30000 });
    record('browser: test COD order', true, page.url());
  } catch (error) {
    record('browser: test COD order', false, error instanceof Error ? error.message.slice(0, 180) : String(error));
  }
}

async function runAdminBrowserChecks(browser) {
  const email = process.env.SMOKE_ADMIN_EMAIL;
  const password = process.env.SMOKE_ADMIN_PASSWORD;
  if (!email || !password) {
    record('browser: admin login + OTP', false, 'Set SMOKE_ADMIN_EMAIL and SMOKE_ADMIN_PASSWORD (and one-time SMOKE_ADMIN_OTP) to enable', true);
    return;
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  try {
    await page.goto(`${ADMIN}/login`, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').fill(password);
    await page.getByRole('button', { name: /continue|sign in|log in/i }).first().click();

    const otp = process.env.SMOKE_ADMIN_OTP;
    if (!otp) {
      await page.locator('input[placeholder="000000"]').waitFor({ state: 'visible', timeout: 20000 });
      record('browser: admin login + OTP', true, 'credentials accepted and OTP screen reached; set SMOKE_ADMIN_OTP to complete verification');
    } else {
      await page.locator('input[placeholder="000000"]').fill(otp);
      await page.getByRole('button', { name: /verify otp/i }).click();
      await page.waitForURL(/\/dashboard/, { timeout: 30000 });
      record('browser: admin login + OTP', true, 'reached /dashboard');
    }
  } catch (error) {
    record('browser: admin login + OTP', false, error instanceof Error ? error.message.slice(0, 180) : String(error));
  } finally {
    await context.close();
  }
}

async function main() {
  console.log(`Helix production smoke — ${BASE}\n`);

  await checkJson('API health', `${API}/health`, (body) => ({
    ok: body?.success === true || /ok/i.test(String(body?.status || body?.message || '')),
    detail: `status=${body?.status ?? body?.message ?? 'ok'}`,
  }));

  const productsBody = await checkJson('catalogue has published products', `${API}/products?limit=100`, (body) => {
    const { list, total } = countOf(body, 'products', 'totalProducts');
    return { ok: total > 0 && list.length > 0, detail: `${total} product(s)` };
  });

  await checkJson('catalogue has active categories', `${API}/categories`, (body) => {
    const { list } = countOf(body, 'categories', 'totalCategories');
    return { ok: list.length > 0, detail: `${list.length} category(ies)` };
  });

  await checkJson('catalogue has brands', `${API}/brands`, (body) => {
    const { list } = countOf(body, 'brands', 'totalBrands');
    return { ok: list.length > 0, detail: `${list.length} brand(s)` };
  });

  await checkJson('combos endpoint', `${API}/combos?limit=100`, (body) => {
    const { total } = countOf(body, 'combos', 'totalCombos');
    return { ok: true, detail: `${total} combo(s)` };
  });

  let xml = '';
  try {
    const res = await request(`${BASE}/sitemap.xml`);
    xml = await res.text();
    record('sitemap.xml reachable', res.ok && /<urlset/i.test(xml), `HTTP ${res.status}`);
  } catch (error) {
    record('sitemap.xml reachable', false, error instanceof Error ? error.message : String(error));
  }

  const sitemapUrls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => match[1].replaceAll('&amp;', '&'));
  const productUrls = sitemapUrls.filter((url) => /\/product\/[^/]+\/[^/]+$/.test(new URL(url).pathname));
  const comboUrls = sitemapUrls.filter((url) => /\/combo\/[^/]+$/.test(new URL(url).pathname));

  const productCount = countOf(productsBody, 'products', 'totalProducts').total;
  record('sitemap lists live products', sitemapUrls.length > 0 && productUrls.length > 0 && productCount > 0,
    `${sitemapUrls.length} URL(s), ${productUrls.length} product(s), live API ${productCount}`);

  // Every URL in the sitemap must answer successfully and must not be a soft 404.
  let failedUrls = 0;
  let firstBad = '';
  const batchSize = 5;
  for (let i = 0; i < sitemapUrls.length; i += batchSize) {
    const batch = sitemapUrls.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await request(url, { timeoutMs: 30000 });
        const html = await res.text();
        const isProductOrCombo = /\/product\/|\/combo\//.test(new URL(url).pathname);
        const soft404 = isProductOrCombo && /product not found|bundle not found|could not load product/i.test(html);
        const demoLeak = isProductOrCombo && /test catalog preview|storefront testing only/i.test(html);
        const noindex = isProductOrCombo && /<meta[^>]+name="robots"[^>]+noindex/i.test(html);
        if (res.status !== 200 || soft404 || demoLeak || noindex) {
          failedUrls += 1;
          firstBad ||= `${url} -> HTTP ${res.status}${soft404 ? ' soft404' : ''}${demoLeak ? ' demo-leak' : ''}${noindex ? ' noindex' : ''}`;
        }
      } catch (error) {
        failedUrls += 1;
        firstBad ||= `${url}: ${error instanceof Error ? error.message : String(error)}`;
      }
    }));
  }
  record('every sitemap URL is 200 without raw soft-404/demo/noindex markers', sitemapUrls.length > 0 && failedUrls === 0,
    sitemapUrls.length === 0 ? 'no sitemap URLs found' : `${sitemapUrls.length - failedUrls}/${sitemapUrls.length} clean${firstBad ? `; ${firstBad}` : ''}`);

  try {
    const res = await request(`${BASE}/site.webmanifest`);
    const manifest = await res.json();
    record('PWA manifest uses Helix brand colours', res.ok && manifest.theme_color?.toLowerCase() !== '#000000' && manifest.background_color?.toLowerCase() !== '#000000',
      `theme=${manifest.theme_color} background=${manifest.background_color}`);
  } catch (error) {
    record('PWA manifest uses Helix brand colours', false, error instanceof Error ? error.message : String(error));
  }

  try {
    const res = await request(`${ADMIN}/login`);
    const html = await res.text();
    const hasPasswordField = /type="password"/.test(html) || /Enter password/.test(html);
    record('admin login page reachable', res.status === 200 && hasPasswordField, `HTTP ${res.status}`);
  } catch (error) {
    record('admin login page reachable', false, error instanceof Error ? error.message : String(error));
  }

  if (comboUrls.length > 0) {
    let bad = 0;
    for (const url of comboUrls) {
      try {
        const res = await request(url, { timeoutMs: 30000 });
        const html = await res.text();
        if (res.status !== 200 || /bundle not found/i.test(html)) bad += 1;
      } catch { bad += 1; }
    }
    record('combo URLs are not soft 404s', bad === 0, `${comboUrls.length - bad}/${comboUrls.length} clean`);
  }

  if (!ALLOW_WRITES) {
    record('test COD order', false, 'Skipped: set SMOKE_ALLOW_WRITES=1 to place one real guest COD order', true);
  }

  const chromium = await loadPlaywright();
  if (chromium && productUrls.length >= 0) {
    const before = results.length;
    await runBrowserChecks(productUrls);
    // Optional admin browser check when credentials are supplied.
    if (process.env.SMOKE_ADMIN_EMAIL && process.env.SMOKE_ADMIN_PASSWORD) {
      let b;
      try {
        b = await launchBrowser(chromium);
        await runAdminBrowserChecks(b);
      } catch (error) {
        record('browser: admin login + OTP', false, error instanceof Error ? error.message : String(error));
      } finally {
        await b?.close();
      }
    } else if (!process.env.SMOKE_ADMIN_EMAIL) {
      record('browser: admin login + OTP', false, 'Set SMOKE_ADMIN_EMAIL and SMOKE_ADMIN_PASSWORD (and one-time SMOKE_ADMIN_OTP) to enable', true);
    }
    void before;
  } else {
    record('browser: product H1 and add-to-cart', false, 'Playwright is not installed; run npm install --no-save playwright', true);
    record('browser: admin login + OTP', false, 'Playwright is not installed', true);
  }

  const failed = results.filter((result) => !result.skipped && !result.ok);
  const skipped = results.filter((result) => result.skipped);
  console.log(`\nSummary: ${results.length - failed.length - skipped.length} passed, ${failed.length} failed, ${skipped.length} skipped`);
  if (failed.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error('Smoke runner crashed:', error);
  process.exitCode = 1;
});
