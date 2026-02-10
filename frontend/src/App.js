import React, { useEffect, useState } from "react";

export default function App() {
  const [hostels, setHostels] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/hostels")
      .then((res) => res.json())
      .then((data) => setHostels(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>HostelHub Kumasi</h1>
      <p>Find hostels in Kumasi easily.</p>

      <h2>Available Hostels</h2>

      {hostels.length === 0 ? (
        <p>No hostels found.</p>
      ) : (
        hostels.map((hostel) => (
          <div
            key={hostel._id}
            style={{
              border: "1px solid gray",
              padding: 10,
              marginBottom: 10,
              borderRadius: 10,
            }}
          >
            <h3>{hostel.name}</h3>
            <p><b>Type:</b> {hostel.type}</p>
            <p><b>Location:</b> {hostel.location}</p>
            <p><b>Price:</b> GH₵ {hostel.price}</p>
            <p>{hostel.description}</p>
          </div>
        ))
      )}
    </div>
  );
}