import React from "react";

function HostelCard({ hostel }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginBottom: "10px"
    }}>
      <h2>{hostel.name}</h2>
      <p>Type: {hostel.type}</p>
      <p>Price: GHS {hostel.price}</p>
      <p>Location: {hostel.location}</p>
      <p>Status: {hostel.available ? "Available" : "Not Available"}</p>
    </div>
  );
}

export default HostelCard;