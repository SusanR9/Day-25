import { useState, useMemo } from "react";

function ListFilter() {
  const [search, setSearch] = useState("");

  const items = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

  const filteredList = useMemo(() => {
    console.log("Filtering...");
    return items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h2>List Filtering</h2>

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredList.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListFilter;