import EntryCard from "./EntryCard.js";

// A grid that fits as many columns of at least 280px as the page allows (three
// on a wide screen, one on a phone) and stretches them to fill the row evenly.
// min(280px, 100%) keeps a single column from overflowing a very narrow phone.
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
    gap: 24,
    marginTop: 24,
  },
};

export default function EntryList({ entries, lang }) {
  return (
    <div style={styles.grid}>
      {entries.map((entry) => (
        <EntryCard key={entry.id} {...entry} lang={lang} />
      ))}
    </div>
  );
}