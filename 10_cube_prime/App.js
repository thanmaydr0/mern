import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Prime from "./prime";
import Cube from "./cube";

function App() {
  return (
    <BrowserRouter>
      <Link to="/prime">Primes</Link>
      <br />
      <Link to="/cube">Cubes</Link>

      <Routes>
        <Route path="/prime" element={<Prime />} />
        <Route path="/cube" element={<Cube />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;