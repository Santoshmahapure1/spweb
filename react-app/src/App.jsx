import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Sports from './components/Sports'
import Features from './components/Features'
import Records from './components/Records'
import Footer from './components/Footer'
import Login from './components/Login'
import Register from './components/Register'
import Profile from './components/Profile'
import SportDetail from './components/SportDetail'

// ... imports
import Achievements from './components/Achievements'
import Transfers from './components/Transfers'
import Events from './components/Events'
import YouthAnalysis from './components/YouthAnalysis'
import { NewsPage, MatchesPage } from './components/Wrappers'

function App() {
  const [selectedSport, setSelectedSport] = useState('football')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // If not logged in, show login/register pages
  if (!isLoggedIn) {
    if (currentPage === 'login') {
      return <Login setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
    }
    if (currentPage === 'register') {
      return <Register setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
    }
  }

  // Common Header prop
  const headerProps = {
    selectedSport, setSelectedSport, isLoggedIn, setIsLoggedIn, setCurrentPage, user, setSearchQuery
  }

  // Routing
  switch (currentPage) {
    case 'profile':
      return <><Header {...headerProps} /><Profile setCurrentPage={setCurrentPage} user={user} setUser={setUser} setIsLoggedIn={setIsLoggedIn} /></>
    case 'records':
      return <><Header {...headerProps} /><Records setCurrentPage={setCurrentPage} /></>
    case 'achievement':
      return <><Header {...headerProps} /><Achievements setCurrentPage={setCurrentPage} /></>
    case 'transfer':
      return <><Header {...headerProps} /><Transfers setCurrentPage={setCurrentPage} /></>
    case 'event':
      return <><Header {...headerProps} /><Events setCurrentPage={setCurrentPage} /></>
    case 'analysis':
      return <><Header {...headerProps} /><YouthAnalysis setCurrentPage={setCurrentPage} /></>
    case 'news':
      return <><Header {...headerProps} /><NewsPage setCurrentPage={setCurrentPage} sport={selectedSport} /></>
    case 'match':
      return <><Header {...headerProps} /><MatchesPage setCurrentPage={setCurrentPage} sport={selectedSport} /></>
  }

  // Sport Details
  const sportPages = ['football', 'basketball', 'tennis', 'hockey', 'cricket']
  if (sportPages.includes(currentPage)) {
    return (
      <>
        <Header {...headerProps} />
        <SportDetail
          sport={currentPage}
          setCurrentPage={setCurrentPage}
          setSelectedSport={setSelectedSport}
        />
      </>
    )
  }

  // Home
  return (
    <div className="app">
      <Header {...headerProps} />
      <Hero />
      <Features setCurrentPage={setCurrentPage} />
      <Footer />
    </div>
  )
}

export default App

