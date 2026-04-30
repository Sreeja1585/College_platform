import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Detail from "./Detail";
import { useLocation } from "react-router-dom";
function App() {
  const [colleges, setColleges] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/colleges")
      .then((res) => res.json())
      .then((data) => setColleges(data));
  }, []);

  const toggleSelect = (college) => {
    if (selected.find((c) => c.id === college.id)) {
      setSelected(selected.filter((c) => c.id !== college.id));
    } else {
      if (selected.length < 3) {
        setSelected([...selected, college]);
      }
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div style={{ padding: "20px" }}>
            <h1>Colleges</h1>

            <h3>Select up to 3 colleges</h3>

            {colleges.map((c) => (
              <div key={c.id} style={{ border: "1px solid", margin: "10px", padding: "10px" }}>
                <input
                  type="checkbox"
                  onChange={() => toggleSelect(c)}
                />
                <Link to={`/college/${c.id}`}>
                  <h2>{c.name}</h2>
                </Link>
                <p>{c.location}</p>
              </div>
            ))}

            <Link to="/compare" state={{ selected }}>
              <button>Compare</button>
            </Link>
          </div>
        }
      />

      <Route path="/college/:id" element={<Detail />} />
      <Route path="/compare" element={<Compare selected={selected} />} />
    </Routes>
  );
}

function Compare() {
  const location = useLocation();
  const selected = location.state?.selected || [];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Compare Colleges</h1>

      {selected.length === 0 ? (
        <p>No colleges selected</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Fees</th>
              <th>Rating</th>
              <th>Placement</th>
            </tr>
          </thead>
          <tbody>
            {selected.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.fees}</td>
                <td>{c.rating}</td>
                <td>{c.placement}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default App;