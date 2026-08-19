import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import { DashboardProvider } from './context/DashboardContext'
import { Toaster } from 'sonner'

export default function App() {
  return (
    <DashboardProvider>
      <Toaster position="top-right" richColors closeButton />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </DashboardProvider>
  )
}
