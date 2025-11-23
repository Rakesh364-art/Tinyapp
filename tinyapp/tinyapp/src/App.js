 import React, { useState } from "react";
import "./App.css";

function App() {
 let [url, setUrl] = useState("");
  let [recent, setRecent] = useState([]);

  const handleShorten = async () => {
    if (!url) return alert("Enter the URL");

    try {
      const res = await fetch("http://localhost:5000/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: url }),
      });
    

      const data = await res.json();
 
     let newEntry = {
        original: data.data.originalUrl,
        short: data.data.shortUrl,
      };

      setRecent([newEntry, ...recent]);
      setUrl("");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Short your URL Here</h1>
        <p>
          Award winning url shortner only in 
          <span className="bold">two clicks</span>
        </p>

        <div className="input-section">
          <input
            type="text"
            placeholder="Paste your large url here"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button onClick={handleShorten}>Make Short</button>
        </div>
      </div>

      <div className="recent">
        <h2>Recent Conversations</h2>

        {recent.map((item, index) => (
          <div className="recent-box" key={index}>
            <span className="tag original">Original</span>
            <p className="url">{item.original}</p>

            <span className="tag converted">Converted</span>
            <p className="short-url">{item.short}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
