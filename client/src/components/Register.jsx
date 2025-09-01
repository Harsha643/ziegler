import React, { useState } from 'react';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cPassword, setCPassword] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();
    if(password !== cPassword) {
    alert("Passwords do not match");
    return;
  }
    
    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      });
      const data = await response.json();
      if (response.ok) {
    
        setUsername('');
        setEmail('');
        setPassword('');
        setCPassword('');
        alert(data.message,"registered");
      } else {
        alert(data ,'Registration failed');
      }
    } catch (error) {
      alert('Error:', error);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        /><br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={8}
        /><br />

        <input
          type="password"
          placeholder=" Confirm Password"
          value={cPassword}
          onChange={e => setCPassword(e.target.value)}
          required
          minLength={8}
        /><br />
        
        <button type="submit">Register</button>
      </form>
      
    </div>
  );
}

export default Register;