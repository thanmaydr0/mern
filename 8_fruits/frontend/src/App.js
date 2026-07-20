import {useState} from "react";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [list, setList]= useState([]);

  const add = async () => {
    await fetch("http://localhost:500/add", {
      method : "POST",
      headers: {
        "Content-Type" : "application/json",
      },
      body: JSON.stringify({name, price}),
    });

    alert("Added");
  };

  const show = async () => {
    const res = await fetch("http://localhost:5000/all");
    setList(await res.json());
  };

  return (
    <div>
      <h1>Personal Details</h1>

      Fruit Name:
      <input onChange={(e) => setName(e.target.value)} />
      <br/>

      Price:
      <input onChange={(e) => setPrice(e.target.value)} />
      <br/>

      <button onClick={add}>Submit</button>
      <button onClick={show}>Show</button>

      {list.map((x) => (
        <p key = {x._id}>
          {x.name} | {x.price}
        </p>
      ))}
    </div>
  );
}

export default App;