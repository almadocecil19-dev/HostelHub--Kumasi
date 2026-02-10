import React, { useState, useEffect } from "react";
import axios from "axios";
import HostelCard from "./components/HostelCard";

const API = "YOUR_BACKEND_URL/api/hostels"; // replace with deployed backend

function App() {
  const [hostels, setHostels] = useState([]);

  useEffect(() => {
    axios.get(API)
      .then(res => setHostels(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>HostelHub Kumasi</h1>
      {hostels.length === 0 && <p>No hostels available yet.</p>}
      {hostels.map(hostel => (
        <HostelCard key={hostel._id} hostel={hostel} />
      ))}
    </div>
  );
}

export default App;