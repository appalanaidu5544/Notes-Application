import React, { useState } from 'react';
import logo from '../assets/logo.png';
import './Login.css'; 

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    if (username.trim()) {
      onLogin(username);
    }
  };

  return (
    <div className="Login-container">
      <img src={logo} alt="App Logo" className="Login-logo" />
      <h2>Login to Notes</h2>
      <input
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;