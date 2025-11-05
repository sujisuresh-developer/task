import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Landing() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      setUsername(loggedInUser)
    } else {
      navigate('/login')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  return (
    <div className="container mt-5">
      <h2>Welcome, {username} </h2>
      <p>You are successfully logged in.</p>
      <button className="btn btn-danger" onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

export default Landing
