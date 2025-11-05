import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    const savedUser = JSON.parse(localStorage.getItem('user'))

    if (!savedUser) {
      alert(' Please register.')
      navigate('/')
      return
    }

    if (username === savedUser.username && password === savedUser.password) {
      localStorage.setItem('loggedInUser', username)
      alert('Login successful!')
      navigate('/landing')
    } else {
      alert('Invalid username or password!')
    }
  }

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form className="form-control p-4" onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">UserName</label>
    <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required/>
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
