import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { searchSections } from "./content.js";

/**
 * Docs — one React Native tree for iOS, Android and web (react-native-web).
 * No platform APIs, no host data: the guides index is bundled content.
 * Opening a full guide needs a host docs-content capability that does not
 * exist yet, so cards are not fake links; the markdown in docs/ stays the
 * source until that capability lands.
 */
export function App({ title = "Docs" }: { title?: string }) {
  const [query, setQuery] = useState("");
  const sections = useMemo(() => searchSections(query), [query]);
  return (
    <View style={styles.page} accessibilityLabel="Docs">
      <Text style={styles.h1} accessibilityRole="header">{title}</Text>
      <Text style={styles.muted}>Documentation and guides for Modula.</Text>
      <TextInput style={styles.search} value={query} onChangeText={setQuery}
        placeholder="Search docs" accessibilityLabel="Search docs" returnKeyType="search" />
      <FlatList data={sections} keyExtractor={(s) => s.id} contentContainerStyle={styles.grid}
        ListEmptyComponent={<Text style={styles.muted}>No guides match that search.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card} accessible accessibilityLabel={`${item.title}. ${item.summary}`}>
            <Text style={styles.h2}>{item.title}</Text>
            <Text style={styles.muted}>{item.summary}</Text>
          </View>
        )} />
      <Text style={styles.meta}>Route: /docs · Package: docs · Namespace: modula.docs</Text>
    </View>
  );
}
export default App;
const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, gap: 12 },
  h1: { fontSize: 28, fontWeight: "700" },
  h2: { fontSize: 18, fontWeight: "600", marginBottom: 6 },
  muted: { fontSize: 15, opacity: 0.75 },
  search: { borderWidth: 1, borderColor: "#888", borderRadius: 10, padding: 12, fontSize: 16 },
  grid: { gap: 12, paddingVertical: 4 },
  card: { borderWidth: 1, borderColor: "#8886", borderRadius: 16, padding: 16 },
  meta: { fontSize: 13, opacity: 0.7 },
});
