/** Content preserved verbatim from the current Svelte DocsHome (still packaged until RN cutover). */
export interface DocSection { id: string; title: string; summary: string }
export const SECTIONS: DocSection[] = [
  { id: "getting-started", title: "Getting Started", summary: "Learn the basics of Modula, modules, plugins, and surfaces." },
  { id: "modules", title: "Modules", summary: "Understand how modules expose widgets, pages, profile tabs, and capabilities." },
  { id: "plugins", title: "Plugins", summary: "See how plugins extend parent modules through extension slots and capabilities." },
  { id: "board", title: "Board", summary: "Explore how Board widgets are added, rendered, and persisted." },
  { id: "marketplace", title: "Marketplace", summary: "Browse, install, update, and diagnose packages through the Marketplace." },
  { id: "developer-cli", title: "Developer CLI", summary: "Use the Modula CLI to create, validate, build, preview, and publish packages." },
];
export function searchSections(query: string): DocSection[] {
  const q = query.trim().toLowerCase();
  if (!q) return SECTIONS;
  return SECTIONS.filter((s) => `${s.title} ${s.summary}`.toLowerCase().includes(q));
}
