import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import PlayerBar from './components/PlayerBar'
import TopNav from './components/TopNav'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Upload from './pages/Upload'
import Search from './pages/Search'
import './App.css'

function App() {
  return (
    <>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <TopNav />
          <div className="content-scroll">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/search" element={<Search />} />
            </Routes>
          </div>
        </main>
      </div>
      <PlayerBar />
    </>
  )
}

export default App
