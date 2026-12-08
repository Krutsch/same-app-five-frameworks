import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { compileSSR } from "hydro-js-integrations/compiler";

const output = new URL("./dist/", import.meta.url);
const source = await readFile(
  new URL("./showcase.mjs", import.meta.url),
  "utf8",
);
const compiled = compileSSR(source, {
  entries: ["renderHeader", "renderMain", "renderFooter"],
  filename: "showcase.mjs",
});
await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(new URL("showcase.mjs", output), compiled),
  copyFile(
    new URL("../next/app/globals.css", import.meta.url),
    new URL("style.css", output),
  ),
  build({
    absWorkingDir: fileURLToPath(new URL(".", import.meta.url)),
    entryPoints: ["client.mjs"],
    outfile: "dist/client.mjs",
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
  }),
]);
