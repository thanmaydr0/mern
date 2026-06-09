import { useState } from "react";

function App() {
  const [usn, setUsn] = useState("");
  const [name, setName] = useState("");
  const [year, setYear] = useState("");

  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);

  const addStudent = async () => {
    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        usn,
        name,
        year_of_admission: year
      })
    });

    alert("Student Added");
  };

  const searchStudent = async () => {
    const res = await fetch(
      `http://localhost:5000/search/${search}`
    );

    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <h2>Add Student</h2>

      <input
        placeholder="USN"
        onChange={e => setUsn(e.target.value)}
      />

      <input
        placeholder="Name"
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Year"
        onChange={e => setYear(e.target.value)}
      />

      <button onClick={addStudent}>
        Add
      </button>

      <hr />

      <h2>Search Student</h2>

      <input
        placeholder="Partial Name"
        onChange={e => setSearch(e.target.value)}
      />

      <button onClick={searchStudent}>
        Search
      </button>

      {result.map(s => (
        <div key={s._id}>
          <p>USN: {s.usn}</p>
          <p>Name: {s.name}</p>
          <p>Year: {s.year_of_admission}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;