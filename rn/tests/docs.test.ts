import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { SECTIONS, searchSections } from "../src/content.js";
test("all six Svelte-era sections preserved", () => {
  assert.deepEqual(SECTIONS.map((s) => s.title),
    ["Getting Started","Modules","Plugins","Board","Marketplace","Developer CLI"]);
});
test("search is real and empty query returns everything", () => {
  assert.equal(searchSections("").length, 6);
  assert.deepEqual(searchSections("board").map((s) => s.id), ["board"]);
  assert.equal(searchSections("zzz").length, 0);
});
test("RN tree has no iOS-only or native-module APIs", () => {
  const src = ["src/App.tsx","src/content.ts","src/index.ts"].map((f) => readFileSync(f, "utf8")).join("\n");
  assert.doesNotMatch(src, /UIKit|SwiftUI|NativeModules|Platform\.OS|ActionSheetIOS|<div/);
  assert.match(readFileSync("src/App.tsx","utf8"), /from "react-native"/);
});
