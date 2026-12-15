# Docs — staged React Native replacement

Additive only. The packaged Svelte frontend, `index.html`, `module.zip`,
`manifest.json` and `module.json` at repo root are unchanged and remain the
current installable path.

`rn/` is the real React Native + react-native-web implementation: one
platform-neutral tree for iOS/Android/web (`src/App.tsx`), web entry
`src/web.tsx`, RNW bundle via `scripts/build-web.mjs` (esbuild alias
react-native -> react-native-web), six guides preserved, real search.
Full guide pages need a host docs-content capability that does not exist
yet, so cards are not fake links.

Cutover (deleting Svelte/zip, pointing manifests at RN) waits on:
1. MPS/module standard RN frontend mode;
2. iOS/Android/web hosts registering the same contribution RN bridge;
3. signing/publishing gates. None is claimed here.
Verify: `cd rn && npm ci && npm run verify`.
