import Sidebar from '../components/Sidebar.jsx'
import HealthScoreCard from '../components/patient/HealthScoreCard.jsx'
import ActionRequired from '../components/patient/ActionRequired.jsx'
import VitalsRow from '../components/patient/VitalsRow.jsx'
import MedicalTimeline from '../components/patient/MedicalTimeline.jsx'
import UpcomingAppointments from '../components/patient/UpcomingAppointments.jsx'

export default function PatientDashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar user={{ name: 'Dr. Admin', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop' }} />

      <main className="flex-1 px-10 py-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Patient Overview</h1>
            <p className="text-slate-500 mt-1.5">Holistic health snapshot and AI analysis.</p>
          </div>
          <button className="relative w-11 h-11 rounded-full bg-white shadow-card border border-slate-100 flex items-center justify-center text-slate-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" />
            </svg>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
          <HealthScoreCard score={86} rating="EXCELLENT" />
          <ActionRequired />
        </div>

        <VitalsRow />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <MedicalTimeline />
          <UpcomingAppointments />
        </div>
      </main>
    </div>
  )
}
