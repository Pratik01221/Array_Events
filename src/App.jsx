import React from "react";
import EventList from "./components/EventList";

function App() {

  const events = [
    {
      name: "Tech Fest",
      date: "10 Oct 2026",
      description: "Annual technical event with coding competitions"
    },
    {
      name: "Cultural Night",
      date: "15 Oct 2026",
      description: "Music, dance and fun activities"
    },
    {
      name: "Sports Day",
      date: "20 Oct 2026",
      description: "Outdoor and indoor sports competitions"
    }
  ];

  return (
    <div>
      <EventList events={events} />
    </div>
  );
}

export default App;