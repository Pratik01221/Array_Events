import React from "react";

export default function EventList({ events }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Events @ IMCC</h2>

      <p><strong>Total Events:</strong> {events.length}</p>

      {events.map((event, index) => (
        <div key={index} style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "8px"
        }}>
          <h3>{event.name}</h3>
          <p><b>Date:</b> {event.date}</p>
          <p><b>Description:</b> {event.description}</p>
        </div>
      ))}
    </div>
  );
}