import React from "react";
import { useState, useEffect } from "react";
import "./App.css"

const Clock = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const time = dateTime.toLocaleTimeString();
  const date = dateTime.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month:"long",
    year : "numeric"
  })
  return(
  <div className="container">
   
    <div className="timer">
      <p>
        <strong>📆Date:</strong>
        {time}
      </p>
      <p>
        <strong>🕑Day:</strong>
        {date}
      </p>
    </div>
  </div>
  )
};

export default Clock;
