import React from "react";

// Accept vals: name, message, time
export default function QuoteCard({ name, message, time }) {
  // Convert time ("time": "YYYY-MM-DDThh:mm:ss") to mm/dd/yyyy
  const date = new Date(time);

  // Jan = 0, add 1 to display for human readability
  const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;

  return (
    <div className="quote-card">
      <p className="quote-name"><strong>{name}</strong></p>
      <p className="quote-message">"{message}"</p>
      <p className="quote-date">{formattedDate}</p>
    </div>
  );
}
