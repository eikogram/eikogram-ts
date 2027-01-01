import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { VERSION } from "../src/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
  name: string;
  version: string;
  license: string;
  main: string;
  types: string;
  exports: Record<string, { types: string; default: string }>;
  files: string[];
};
const cargo = readFileSync(join(root, "Cargo.toml"), "utf8");
const lock = readFileSync(join(root, "Cargo.lock"), "utf8");

describe("package", () => {
  it("declares the npm entry points and ships the wasm vendor tree", () => {
    assert.equal(pkg.name, "eikogram");
    assert.equal(pkg.version, "0.1.0");
    assert.equal(pkg.license, "BSD-2-Clause");
    assert.equal(pkg.main, "dist/index.js");
    assert.equal(pkg.types, "dist/index.d.ts");
    assert.deepEqual(pkg.exports["."], {
      types: "./dist/index.d.ts",
      default: "./dist/index.js",
    });
    assert.ok(pkg.files.includes("dist/"));
    assert.ok(pkg.files.includes("vendor/eikogram-wasm/"));

    // The build output the entry points name is present.
    assert.ok(existsSync(join(root, pkg.main)));
    assert.ok(existsSync(join(root, pkg.types)));
  });

  it("exports the package version constant", () => {
    assert.equal(VERSION, pkg.version);
  });

  it("pins the eikogram crate with the gradients feature only", () => {
    assert.match(cargo, /^eikogram = \{ version = "0\.1\.7", features = \["gradients"\] \}$/m);
    const dependency = /^eikogram = \{.*\}$/m.exec(cargo)?.[0] ?? "";
    assert.ok(!dependency.includes("raster"));
    assert.ok(!dependency.includes("tracing"));
    assert.ok(!dependency.includes("diagnostics"));
    assert.match(cargo, /^wasm-bindgen = "0\.2\.132"$/m);
    assert.match(lock, /name = "eikogram"\nversion = "0\.1\.7"/);
    assert.match(lock, /name = "wasm-bindgen"\nversion = "0\.2\.132"/);
  });

  it("vendors the wasm build from the eikogram version in Cargo.toml", () => {
    const vendor = join(root, "vendor", "eikogram-wasm");
    for (const file of [
      "eikogram_wasm.cjs",
      "eikogram_wasm_bg.wasm",
      "eikogram_wasm.d.ts",
      "eikogram_wasm_bg.wasm.d.ts",
      "BUILT_FROM",
      "LICENSE",
    ]) {
      assert.ok(existsSync(join(vendor, file)), `missing vendor/eikogram-wasm/${file}`);
    }
    const pinned = /^eikogram = \{ version = "([^"]+)"/m.exec(cargo)?.[1];
    assert.ok(pinned, "Cargo.toml must depend on a eikogram crate version");
    const builtFrom = readFileSync(join(vendor, "BUILT_FROM"), "utf8").trim().split("\n");
    assert.equal(builtFrom[0], pinned);

    const wasm = readFileSync(join(vendor, "eikogram_wasm_bg.wasm"));
    assert.deepEqual(Array.from(wasm.subarray(0, 4)), [0x00, 0x61, 0x73, 0x6d]);
  });
});
