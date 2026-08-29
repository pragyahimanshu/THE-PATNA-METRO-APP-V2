import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Planner from '../pages/Planner.jsx'
import MapPage from '../pages/Map.jsx'
import StationsPage from '../pages/Stations.jsx'
import FarePage from '../pages/Fare.jsx'
import AboutPage from '../pages/About.jsx'
import LoadingScreen from '../components/common/Loading.jsx'
import MainLayout from '../layouts/MainLayout.jsx'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plan" element={<Planner />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/stations" element={<StationsPage />} />
        <Route path="/fare" element={<FarePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  )
}

export default App
