import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { renderFooter, renderHeader, renderMain } from "./dist/showcase.mjs";

const [catalog, client, css] = await Promise.all([
  readFile(new URL("../../products.json", import.meta.url), "utf8").then(
    JSON.parse,
  ),
  readFile(new URL("./dist/client.mjs", import.meta.url)),
  readFile(new URL("./dist/style.css", import.meta.url), "utf8"),
]);
const products = catalog.map((product) => ({
  ...product,
  searchName: product.name.toLowerCase(),
}));
const head = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Widget Showcase - Hydro.js</title><style>${css}</style><script type="module" src="/client.mjs"></script></head><body>`;

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://127.0.0.1");
  if (request.method === "GET" && pathname === "/") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end(
      `${head}${renderHeader()}${renderMain(products)}${renderFooter(Date.now())}</body></html>`,
    );
  } else if (request.method === "GET" && pathname === "/client.mjs") {
    response.setHeader("Content-Type", "text/javascript; charset=utf-8");
    response.end(client);
  } else {
    response.writeHead(404).end();
  }
}).listen(Number(process.env.PORT ?? 8105), "127.0.0.1");
