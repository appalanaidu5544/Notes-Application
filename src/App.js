import React, { useState } from 'react';
import './App.css';
import logo from './assets/logo.png';
import Login from './components/Login';
import Notes from './components/Notes';

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} alt="App Logo" className="App-logo" />
        <h1>Notes Application</h1>
      </header>

      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <Notes username={user} />
      )}
    </div>
  );
}

export default App;