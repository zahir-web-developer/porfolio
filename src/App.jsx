import './index.css'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import AllWorksPage from './components/AllWorksPage'
import { useState, useEffect } from 'react'

function HomePage({ isDark, onToggle }) {
  return (
    <>
      <Navbar />
      <Hero isDark={isDark} onToggle={onToggle} />
      <Projects />
      <About />
      <Contact />
    </>
  )
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.removeAttribute('data-theme')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark(prev => !prev)

  return (
    <Routes>
      <Route path="/" element={<HomePage isDark={isDark} onToggle={toggleTheme} />} />
      <Route path="/works" element={<AllWorksPage />} />
    </Routes>
  )
}
