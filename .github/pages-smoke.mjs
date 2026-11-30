/**
 * Smoke test browser eksternal terhadap URL deployment (Vercel/Pages).
 * Dijalankan dari GitHub Actions (jaringan luar) — bukan dari dalam sandbox.
 * Usage: PAGES_URL=https://... node .github/pages-smoke.mjs
 */
import puppeteer from "puppeteer-core";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const URL_BASE = process.env.PAGES_URL;
if (!URL_BASE) {
  console.log("FAIL url tidak ada (PAGES_URL)");
  process.exit(1);
}

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
let pass = 0;
let fail = 0;
const ok = (n, c, e = "") => {
  c ? pass++ : fail++;
  console.log((c ? "PASS " : "FAIL ") + n + (e ? " | " + e : ""));
};

// Buka URL (retry — propagasi CDN).
let loaded = false;
for (let i = 0; i < 5; i++) {
  try {
    await page.goto(URL_BASE, { waitUntil: "networkidle2", timeout: 30000 });
    loaded = true;
    break;
  } catch (e) {
    await sleep(5000);
  }
}
ok("URL HTTPS terbuka dari luar", loaded, URL_BASE);
if (!loaded) {
  await browser.close();
  process.exit(1);
}

const nav = async (re) => {
  await page.evaluate((src) => {
    const rx = new RegExp(src, "i");
    [...document.querySelectorAll("nav button")].find((b) => rx.test(b.textContent || ""))?.click();
  }, re);
  await sleep(700);
};

//1. Bank Soal (tab default)
let h = await page.evaluate(() => document.querySelector("h2")?.textContent || "");
ok("Bank Soal", /Latih Pemahamanmu/i.test(h), h.slice(0, 40));

//2. Mode Kunci Tersembunyi
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((b) =>
    (b.textContent || "").includes("Kunci Tersembunyi")
  )?.click();
});
await sleep(500);
ok(
  "Mode Kunci Tersembunyi",
  await page.evaluate(() => document.body.innerText.includes("Mode Latihan"))
);
await page.evaluate(() => {
  [...document.querySelectorAll("button")].find((b) =>
    (b.textContent || "").trim().includes("Instan")
  )?.click();
});
await sleep(400);

//3. Simulasi ASAS
await nav("simulasi");
h = await page.evaluate(() => document.querySelector("h2")?.textContent || "");
ok("Simulasi ASAS", /Ujian dengan Timer/i.test(h), h.slice(0, 40));

//4. Kisi-Kisi MTK
await nav("kisi.?mtk");
const kisi = await page.evaluate(() => ({
  rows: document.querySelectorAll("article").length,
  prov: document.body.innerText.includes("transkripsi sementara"),
}));
ok("Kisi-Kisi MTK17 baris + badge", kisi.rows === 17 && kisi.prov, JSON.stringify(kisi));

//5. Ringkasan Materi + PDF
await nav("materi|ringkasan");
const mat = await page.evaluate(() =>
  [...document.querySelectorAll("a")].filter((a) =>
    (a.getAttribute("href") || "").endsWith(".pdf")
  ).length
);
ok("Ringkasan Materi + strip PDF", mat >= 6, "pdf=" + mat);
const pdfOk = await page.evaluate(async () => {
  const a = [...document.querySelectorAll("a")].find((x) =>
    (x.getAttribute("href") || "").endsWith(".pdf")
  );
  if (!a) return false;
  const r = await fetch(a.href, { method: "HEAD" });
  return r.status === 200;
});
ok("PDF contoh HEAD200", pdfOk);

//6. Kalkulator
await nav("kalkulator");
ok("Kalkulator", await page.evaluate(() => document.querySelectorAll("input, select").length > 0));

//7. Kisi-Kisi PPKn
await nav("ppkn");
ok("Kisi-Kisi PPKn", await page.evaluate(() => document.body.innerText.length > 500));

//8. Mobile390
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await nav("bank");
const ov = await page.evaluate(() =>
  Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)
);
ok("Mobile390 overflow0", ov === 0, "w=" + ov);

ok("Nol page error", errs.length === 0, errs.slice(0, 2).join("; "));
await browser.close();
console.log("RESULT " + pass + " pass / " + fail + " fail");
process.exit(fail ? 1 : 0);
