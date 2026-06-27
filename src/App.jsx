import { useState } from 'react';
import quotes from './data/quotes';
import './App.css';

function App() {

  const [currentQuote, setCurrentQuote] = useState(0);
  function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    setCurrentQuote(randomIndex);
}

  return (
  <div className="app">

    <div className="quote-card">

      <h1 className="title">
        Random Quote Generator
      </h1>

      <h2 className="quote">
        "{quotes[currentQuote].quote}"
      </h2>

      <p className="author">
        — {quotes[currentQuote].author}
      </p>

      <button onClick={getRandomQuote}>
        🎲 New Quote
      </button>

    </div>

  </div>
);
}

export default App;