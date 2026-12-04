import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { after, before, test } from "node:test";
import sharp from "sharp";
import jsQR from "jsqr";
import { faro, municipalDemo, faroQuestions } from "../src/data/faro";
import { PUBLIC_SITE_URL, resolveSiteUrl } from "../src/lib/site-url";

let server: ChildProcess;
let base: string;
let output = "";

test("portfolio QR downloads decode to production in both languages, including the saved card", async () => {
  for (const lang of ["es", "en"]) {
    const target = `${PUBLIC_SITE_URL}${lang === "en" ? "/en" : "/"}`;
    const home = await (await fetch(`${base}${lang === "en" ? "/en" : "/"}`)).text();
    assert.ok(home.includes(`/compartir/${lang}.svg`));
    assert.ok(home.includes(`/compartir/${lang}-tarjeta.png`));
    for (const asset of [`${lang}.svg`, `${lang}.png`, `${lang}-tarjeta.png`]) {
      const response = await fetch(`${base}/compartir/${asset}`);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type")!, asset.endsWith("svg") ? /image\/svg\+xml/ : /image\/png/);
      const buffer = Buffer.from(await response.arrayBuffer());
      const image = sharp(buffer);
      if (asset.endsWith("-tarjeta.png")) {
        const metadata = await image.metadata();
        assert.equal(metadata.width, 1440);
        assert.equal(metadata.height, 1920);
      }
      if (asset.endsWith(".png") && !asset.includes("tarjeta")) {
        assert.equal((await image.metadata()).width, 2048);
      }
      const { data, info } = await image.resize({ width: 720 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height);
      assert.equal(decoded?.data, target, `${asset} must be scannable and open the public portfolio`);
    }
  }
  assert.equal((await fetch(`${base}/compartir/unknown.svg`)).status, 404);
});

before(async () => {
  const socket = createServer();
  await new Promise<void>((resolve) => socket.listen(0, "127.0.0.1", resolve));
  const address = socket.address();
  assert.ok(address && typeof address !== "string");
  const port = address.port;
  await new Promise<void>((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: ["ignore", "pipe", "pipe"], windowsHide: true,
  });
  server.stdout?.on("data", chunk => { output += chunk; });
  server.stderr?.on("data", chunk => { output += chunk; });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(output);
    try { if ((await fetch(`${base}/robots.txt`)).ok) return; } catch { /* Startup */ }
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  throw new Error(`Production server did not start: ${output}`);
}, { timeout: 30000 });

after(async () => {
  if (server && server.exitCode === null) {
    await new Promise<void>(resolve => { server.once("exit", () => resolve()); server.kill(); });
  }
});

function attributes(tag: string) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1]!, match[2]!.replaceAll("&amp;", "&").replaceAll("&quot;", '"')]));
}

test("public origin migrates the retired alias and normalizes configured origins", () => {
  assert.equal(resolveSiteUrl(), PUBLIC_SITE_URL);
  assert.equal(resolveSiteUrl("  "), PUBLIC_SITE_URL);
  assert.equal(resolveSiteUrl("https://portfolio-next-xi-nine.vercel.app/"), PUBLIC_SITE_URL);
  assert.equal(resolveSiteUrl(`${PUBLIC_SITE_URL}/`), PUBLIC_SITE_URL);
  assert.equal(resolveSiteUrl("https://example.com/"), "https://example.com");
  assert.throws(() => resolveSiteUrl("file:///tmp/site"));
});

test("FARO serves its canonical, discoverable content, connected schema and working social image", async () => {
  const response = await fetch(`${base}/faro`, { headers: { "User-Agent": "facebookexternalhit/1.1" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => attributes(match[0]));
  const meta = Object.fromEntries(tags.map(tag => [tag.property ?? tag.name, tag.content]));
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]));
  assert.equal(links.find(tag => tag.rel === "canonical")?.href, `${PUBLIC_SITE_URL}/faro`);
  assert.equal(meta["og:url"], `${PUBLIC_SITE_URL}/faro`);
  assert.equal(meta["og:image"], `${PUBLIC_SITE_URL}${faro.socialImage}`);
  assert.equal(meta["twitter:image"], meta["og:image"]);
  assert.equal(meta["og:image:width"], "1200");
  assert.equal(meta["og:image:height"], "630");
  assert.equal(meta["og:image:alt"], faro.socialImageAlt);
  assert.equal(meta["description"], faro.description);
  assert.match(meta["robots"]!, /index, follow/);
  assert.doesNotMatch(html, /portfolio-next-xi-nine\.vercel\.app/);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  assert.match(html, /FARO: digesto digital/);
  assert.match(html, /De archivos dispersos a un digesto digital/);
  assert.ok(html.includes(`href="${municipalDemo.url}"`));
  assert.match(html, /Explorar el Digesto de Catamarca/);
  const rawSchema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]!));
  const graph = rawSchema.flatMap(schema => schema["@graph"] ?? []);
  const page = graph.find(node => node["@type"] === "WebPage");
  assert.equal(page.url, `${PUBLIC_SITE_URL}/faro`);
  assert.ok(graph.some(node => node["@id"] === page.isPartOf["@id"] && node["@type"] === "WebSite"));
  const primaryImage = graph.find(node => node["@id"] === page.primaryImageOfPage["@id"]);
  assert.equal(primaryImage.url, meta["og:image"]);
  assert.equal(primaryImage.width, 1200);
  assert.equal(primaryImage.height, 630);
  const faq = graph.find(node => node["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, faroQuestions.length);
  for (const [question, answer] of faroQuestions) {
    assert.ok(html.includes(question));
    assert.ok(html.includes(answer));
    assert.ok(faq.mainEntity.some((item: { name: string; acceptedAnswer: { text: string } }) => item.name === question && item.acceptedAnswer.text === answer));
  }
  for (const url of new Set([meta["og:image"], meta["twitter:image"]])) {
    const image = await fetch(`${base}${new URL(url!).pathname}`);
    assert.equal(image.status, 200);
    assert.match(image.headers.get("content-type")!, /image\/png/);
    const info = await sharp(Buffer.from(await image.arrayBuffer())).metadata();
    assert.equal(info.width, 1200);
    assert.equal(info.height, 630);
  }
});

test("the FARO journey links to the public Digesto and serves its demonstrations", async () => {
  const response = await fetch(`${base}/faro/como-funciona`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes(`href="${municipalDemo.url}"`));
  assert.match(html, /Ver en el mapa legal/);
  assert.match(html, /29 páginas/);
  assert.doesNotMatch(html, /renovadas|nuevas capturas|Capturas municipales del|Recorrido actualizado/);
  for (const name of ["cat-categorias", "cat-mapa-guia", "cat-mobile-mapa-guia", "cat-informe"]) {
    const image = await fetch(`${base}/images/faro/recorrido/${name}.webp`);
    assert.equal(image.status, 200);
    const metadata = await sharp(await image.arrayBuffer()).metadata();
    assert.ok(metadata.width && metadata.width >= 860);
  }
  for (const mode of ["claro", "oscuro"]) {
    const pdf = await fetch(`${base}/faro/documentos/faro-presentacion-${mode}.pdf`);
    assert.equal(pdf.status, 200);
    assert.match(pdf.headers.get("content-type") ?? "", /application\/pdf/);
    assert.doesNotMatch(pdf.headers.get("content-disposition") ?? "", /attachment/i);
    const buffer = Buffer.from(await pdf.arrayBuffer());
    assert.equal(buffer.subarray(0, 5).toString(), "%PDF-");
  }
});

test("portfolio documents open in a separate tab without forced downloads", async () => {
  for (const route of ["/", "/en", "/faro", "/faro/como-funciona",
    "/investigacion/mapa-legal-observatorio-leyes", "/en/research/legal-map-law-observatory",
    "/investigacion/reduccion-costos-lectura-observatorio-leyes", "/en/research/reducing-reading-costs-law-observatory"]) {
    const response = await fetch(`${base}${route}`);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    const documents = [...html.matchAll(/<a\b[^>]*href="[^"]+\.pdf"[^>]*>/g)];
    assert.ok(documents.length > 0, route);
    for (const [tag] of documents) {
      const anchor = attributes(tag);
      assert.equal(anchor.target, "_blank", `${route}: ${anchor.href}`);
      assert.match(anchor.rel ?? "", /noopener/);
      assert.doesNotMatch(tag, /\bdownload(?:\s|=|>)/);
    }
  }
});

test("cognitive debt paper preserves the full article and opens a preview before download", async () => {
  const assetBase = '/papers/deuda-tecnica-delegacion-cognitiva';
  const pdfHref = `${assetBase}/ariel-eitner-deuda-tecnica.pdf`;
  for (const [lang, route, index] of [
    ['es', '/investigacion/deuda-tecnica-delegacion-cognitiva', '/investigacion'],
    ['en', '/en/research/cognitive-delegation-technical-debt', '/en/research'],
  ]) {
    const response = await fetch(`${base}${route}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok((await (await fetch(`${base}${index}`)).text()).includes(`href="${route}"`));
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    for (const id of ['resumen', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 'bibliografia']) {
      assert.ok(html.includes(`id="${id}"`), `${route}: ${id}`);
    }
    for (let i = 1; i <= 25; i++) assert.ok(html.includes(`id="ref${i}"`));
    assert.ok(html.includes('class="fraction"'));
    assert.ok(html.includes('role="region" aria-label="Tabla del paper"'));
    assert.ok(html.includes(`href="${route}/pdf"`));
    assert.doesNotMatch(html, /<a\b[^>]*\bdownload[\s=>]/);
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]!));
    const article = schema.flatMap(s => s['@graph'] ?? []).find(s => s['@type'] === 'ScholarlyArticle');
    assert.equal(article.datePublished, '2026-12-03');
    assert.equal(article.inLanguage, 'es-AR');
    const preview = await fetch(`${base}${route}/pdf`);
    assert.equal(preview.status, 200);
    const previewHtml = await preview.text();
    assert.ok(previewHtml.includes(`${assetBase}/pagina-01.webp`));
    const pdfLinks = [...previewHtml.matchAll(/<a\b[^>]*>/g)].map(m => attributes(m[0])).filter(a => a.href === pdfHref);
    assert.equal(pdfLinks.find(a => a.download)?.download, 'ariel-eitner-deuda-tecnica.pdf');
    assert.equal(pdfLinks.find(a => a.target === '_blank')?.target, '_blank');
    assert.ok(previewHtml.includes(lang === 'es' ? 'Volver a la lectura web' : 'Back to web reading'));
    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    assert.ok(sitemap.includes(`<loc>${PUBLIC_SITE_URL}${route}</loc>`));
    assert.ok(!sitemap.includes(`<loc>${PUBLIC_SITE_URL}${route}/pdf</loc>`));
  }
  const pdf = await fetch(`${base}${pdfHref}`);
  assert.match(pdf.headers.get('content-type') ?? '', /application\/pdf/);
  assert.doesNotMatch(pdf.headers.get('content-disposition') ?? '', /attachment/i);
  assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).toString(), '%PDF-');
  for (let i = 1; i <= 16; i++) {
    const response = await fetch(`${base}${assetBase}/pagina-${String(i).padStart(2, '0')}.webp`);
    assert.equal(response.status, 200);
    const image = await sharp(await response.arrayBuffer()).metadata();
    assert.ok(image.width && image.width > 1400);
  }
});

test("robots and sitemap consistently advertise the public origin and FARO images", async () => {
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${PUBLIC_SITE_URL}/sitemap.xml`));
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.ok(sitemap.includes(`<loc>${PUBLIC_SITE_URL}/faro</loc>`));
  assert.ok(sitemap.includes(`<image:loc>${PUBLIC_SITE_URL}${faro.socialImage}</image:loc>`));
  assert.doesNotMatch(sitemap + robots, /portfolio-next-xi-nine/);
  const scopedResponse = await fetch(`${base}/faro/sitemap.xml`);
  assert.equal(scopedResponse.status, 200);
  const scoped = await scopedResponse.text();
  assert.deepEqual([...scoped.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).sort(), [
    `${PUBLIC_SITE_URL}/faro`, `${PUBLIC_SITE_URL}/faro/como-funciona`, `${PUBLIC_SITE_URL}/faro/ia`,
  ].sort());
  assert.ok(robots.includes(`Sitemap: ${PUBLIC_SITE_URL}/faro/sitemap.xml`));
  const verification = await fetch(`${base}/faro/googlea5f29fa56ca86491.html`);
  assert.equal(verification.status, 200);
  assert.equal((await verification.text()).trim(), "google-site-verification: googlea5f29fa56ca86491.html");
});

test("static identity has original proportions, resolved colors and no animation dependency", async () => {
  const svg = await readFile("public/images/faro/faro-mark.svg", "utf8");
  assert.ok(svg.includes('viewBox="0 0 640 690"'));
  assert.doesNotMatch(svg, /var\(--|<animate|animation:|class=/);
  for (const [file, width] of [["faro-mark.png", 512], ["faro-icon.png", 192], ["faro-apple.png", 180]] as const) {
    const image = await fetch(`${base}/images/faro/${file}`);
    assert.equal(image.status, 200);
    const info = await sharp(Buffer.from(await image.arrayBuffer())).metadata();
    assert.equal(info.width, width);
    assert.equal(info.height, width);
  }
  const research = await (await fetch(`${base}/investigacion/mapa-legal-observatorio-leyes`)).text();
  assert.match(research, /href="\/faro"/);
  assert.ok(research.includes("FARO, digesto digital para municipios"));
});
