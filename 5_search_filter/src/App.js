import React, {useState} from "react";

function App() {
  const items = ["Eren", "Mikasa", "Armin", "Levi"];

  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
);

return (
  <div>
    <label>Search: </label>
    <input
      type = "text"
      value = {search}
      onChange = {(e) => setSearch(e.target.value)}
    />

    <ul>
      {filteredItems.map((item, index) => (
        <li key = {index}>{item}</li>
      ))}
    </ul>
  </div>
)

}

export default App;