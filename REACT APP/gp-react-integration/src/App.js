import {useState} from 'react';
import './styles.css';

function App() {
  const [message, setMessage] = useState('');
  const [displayMessage, setDisplayMessage] = useState('Hello World');

  return (
    <div className="container">
      <h1>React App</h1>

      <label>User Input</label>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter a message"
      />

      <button onClick={() => setDisplayMessage(message)}>
        Update Message
      </button>

      <h2>{displayMessage}</h2>
    </div>
  );
}

export default App; 