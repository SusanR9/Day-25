import { useState, useMemo } from "react";

function SearchApp() {
  const [query, setQuery] = useState("");

  const data = [
    "React",
    "Angular",
    "Vue",
    "Node",
    "JavaScript",
    "Python",
    "Django"
  ];

  const suggestions = useMemo(() => {
    console.log("Searching...");
    return data.filter(item =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div>
      <h2>Search Suggestions</h2>

      <input
        type="text"
        placeholder="Search tech..."
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {suggestions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchApp;