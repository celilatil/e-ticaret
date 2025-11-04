import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Fetch error:', err));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>E-Ticaret Sitemize Hoş Geldiniz!</h1>
        <p>Backend'den Gelen Mesaj: {message}</p>
      </header>
    </div>
  );
}

export default App;
