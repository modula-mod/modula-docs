// Web only: registers the same RN tree. Bundler aliases react-native to
// react-native-web (scripts/build-web.mjs). Native hosts import src/index.ts.
import { AppRegistry } from "react-native";
import { App } from "./App.js";
AppRegistry.registerComponent("ModulaDocs", () => App);
AppRegistry.runApplication("ModulaDocs", { rootTag: document.getElementById("app") });
