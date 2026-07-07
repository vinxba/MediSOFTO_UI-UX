import EmergencyHeader from '../components/emergency/EmergencyHeader.jsx'
import SosButton from '../components/emergency/SosButton.jsx'
import LocationStatus from '../components/emergency/LocationStatus.jsx'
import QuickActions from '../components/emergency/QuickActions.jsx'
import LiveMap from '../components/emergency/LiveMap.jsx'

export default function Emergency() {
  const handleActivate = () => {
    // hook up real SOS activation logic here
    console.log('SOS activated')
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-10" style={{ background: '#eef1f8' }}>
      <div className="w-[390px] max-w-full bg-white rounded-[2.5rem] shadow-soft border border-slate-200 overflow-hidden">
        <EmergencyHeader />

        <div className="px-6 pb-8">
          <h1 className="text-center text-2xl font-extrabold text-red-600 mt-2">Are you in danger?</h1>
          <p className="text-center text-slate-500 text-sm mt-2 leading-relaxed">
            Pressing SOS will broadcast your location and notify emergency services instantly.
          </p>

          <SosButton onActivate={handleActivate} />
          <LocationStatus />
          <QuickActions />
          <LiveMap />
        </div>
      </div>
    </div>
  )
}
