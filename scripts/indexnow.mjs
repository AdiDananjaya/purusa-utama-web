import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "..", "public");

const ORIGIN = process.env.INDEXNOW_ORIGIN ?? "https://www.purusautama.com";
const HOST = new URL(ORIGIN).host;

// Keep in sync with app/sitemap.ts / app/data/servicePages.ts
const DEFAULT_PATHS = [
  "/",
  "/layanan",
  "/layanan/sewa-tenda-vip-bali",
  "/layanan/sewa-tenda-plafon-bali",
  "/layanan/dekorasi-pernikahan-bali",
  "/layanan/sewa-kursi-meja-bali",
  "/layanan/sewa-ac-pencahayaan-bali",
  "/layanan/event-corporate-bali",
  "/layanan/sewa-tenda-seririt",
  "/layanan/sewa-tenda-buleleng",
];

async function findKey() {
  if (process.env.INDEXNOW_KEY) {
    return { key: process.env.INDEXNOW_KEY.trim(), keyFile: null };
  }

  const files = await readdir(publicDir);
  const keyFile = files.find((file) => /^[a-f0-9]{32}\.txt$/.test(file));

  if (!keyFile) {
    throw new Error(
      "No IndexNow key file found in public/. Expected a 32-character hex .txt file."
    );
  }

  const key = (await readFile(path.join(publicDir, keyFile), "utf8")).trim();
  if (!new RegExp(`^${keyFile.replace(".txt", "")}$`).test(key)) {
    throw new Error(
      `Key file public/${keyFile} must contain the same key as its filename.`
    );
  }

  return { key, keyFile };
}

function buildUrlList() {
  const extra = process.argv.slice(2);
  const paths = extra.length > 0 ? extra : DEFAULT_PATHS;

  return paths.map((input) => {
    const value = input.startsWith("http") ? input : `${ORIGIN}${input}`;
    const url = new URL(value);
    if (url.host !== HOST) {
      throw new Error(`Refusing URL for unexpected host: ${value}`);
    }
    return url.toString();
  });
}

async function main() {
  const { key, keyFile } = await findKey();
  const urlList = buildUrlList();
  const keyLocation = `${ORIGIN}/${keyFile ?? `${key}.txt`}`;

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation,
      urlList,
    }),
  });

  const body = await response.text();

  if (response.status !== 200 && response.status !== 202) {
    console.error(`IndexNow submission failed: HTTP ${response.status} ${body}`);
    process.exit(1);
  }

  console.log(
    `IndexNow accepted (HTTP ${response.status}) for ${urlList.length} URLs on ${HOST}.`
  );
  for (const url of urlList) console.log(`  ${url}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
