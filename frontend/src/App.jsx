import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [results, setResults] = useState([]);

  const searchBusiness = async () => {
    const res = await fetch(
      `http://127.0.0.1:5000/search?category=${message}`
    );
    const data = await res.json();
    setResults(data);
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>Local Business AI Chatbot</h1>

      <input
        type="text"
        placeholder="Type: salon, doctor, hotel..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ padding: 10, width: 250 }}
      />

      <button onClick={searchBusiness} style={{ marginLeft: 10, padding: 10 }}>
        Search
      </button>

      <h2>Results:</h2>

      {results.length === 0 && <p>No businesses found</p>}

      <ul>
        {results.map((b, i) => (
          <li key={i}>
            <b>{b[0]}</b> — {b[1]} — {b[2]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
