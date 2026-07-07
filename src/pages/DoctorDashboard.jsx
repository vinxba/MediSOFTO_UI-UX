import Sidebar from '../components/Sidebar.jsx'
import PatientQueue from '../components/doctor/PatientQueue.jsx'
import AiInsight from '../components/doctor/AiInsight.jsx'
import TodaySchedule from '../components/doctor/TodaySchedule.jsx'
import RevenueCard from '../components/doctor/RevenueCard.jsx'
import RecentEmrFiles from '../components/doctor/RecentEmrFiles.jsx'

export default function DoctorDashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar proBadge user={{ name: 'Dr. Admin', avatar: null }} />

      <main className="flex-1 px-10 py-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900">Overview</h1>
            <p className="text-slate-500 mt-1.5">Manage your daily schedule, active consultations, and clinical insights.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-full pl-4 pr-5 py-2.5 shadow-card text-sm text-slate-400 font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input type="text" placeholder="Search EMR" className="outline-none bg-transparent placeholder:text-slate-400 w-32" />
            </label>
            <button className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 transition text-white font-semibold text-sm pl-4 pr-5 py-2.5 rounded-full">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New Consult
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
          <PatientQueue />
          <div className="space-y-6">
            <AiInsight />
            <TodaySchedule />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <RevenueCard />
          <RecentEmrFiles />
        </div>
      </main>
    </div>
  )
}
