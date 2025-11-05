import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Landing from './Landing'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={< Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/landing" element={<Landing />} />
      </Routes>
    </Router>
  )
}

export default App
