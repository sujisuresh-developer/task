import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = (e) => {

    const userData = { username, email, password }
    localStorage.setItem('user', JSON.stringify(userData))

    alert('Registration successful!.')
    navigate('/login')
  }

  return (
    <div className="container mt-5">
    <h2>Register</h2>
<form className="form-control p-4" onSubmit={handleRegister}>
<div className="mb-3">
<label className="form-label">UserName</label>
<input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required /></div>

<div className="mb-3">
<label className="form-label">Email address </label>
<input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
</div>

<div className="mb-3">
<label className="form-label">Password</label>
<input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required/>
</div>

<button type="submit" className="btn btn-primary">Register</button>
<button type="button" onClick={() => navigate('/login')} className="btn btn-secondary ms-3">Login Here</button>
</form>
</div>
  )
}

export default Register
