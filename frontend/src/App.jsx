import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);

  const searchVillage = async (value) => {
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    const res = await fetch(
      `http://localhost:3000/autocomplete?q=${value}`
    );
    const data = await res.json();
    setResults(data);
  };

  const selectVillage = (item) => {
    setSelected(item);
    setQuery(item.label);
    setResults([]);
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h2>Village Address Autocomplete</h2>

      <input
        type="text"
        placeholder="Search village..."
        value={query}
        onChange={(e) => searchVillage(e.target.value)}
        style={{ width: 300, padding: 8 }}
      />

      {results.length > 0 && (
        <div style={{ border: "1px solid #ccc", width: 300 }}>
          {results.map((item) => (
            <div
              key={item.value}
              onClick={() => selectVillage(item)}
              style={{
                padding: 8,
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div style={{ marginTop: 20 }}>
          <h3>Selected Address</h3>
          <p>{selected.fullAddress}</p>
        </div>
      )}
    </div>
  );
}

export default App;