// Real react-native-web bundle: the identical RN component tree, with the
// bundler aliasing react-native -> react-native-web. No web fork of the UI.
import { build } from "esbuild";
await build({
  entryPoints: ["src/web.tsx"], bundle: true, outfile: "dist/web.js",
  platform: "browser", format: "iife", jsx: "automatic",
  alias: { "react-native": "react-native-web" },
  define: { "process.env.NODE_ENV": '"production"', __DEV__: "false", global: "window" },
  logLevel: "info",
});
