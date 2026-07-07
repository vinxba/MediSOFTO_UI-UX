import { Routes, Route } from 'react-router-dom'
import DemoNav from './components/DemoNav.jsx'
import Landing from './pages/Landing.jsx'
import Triage from './pages/Triage.jsx'
import Emergency from './pages/Emergency.jsx'
import PatientDashboard from './pages/PatientDashboard.jsx'
import DoctorDashboard from './pages/DoctorDashboard.jsx'

export default function App() {
  return (
    <div className="font-sans text-slate-800 antialiased">
      <DemoNav />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/triage" element={<Triage />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
      </Routes>
    </div>
  )
}
