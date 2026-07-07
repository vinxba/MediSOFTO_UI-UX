import Header from '../components/Header.jsx'
import ChatPanel from '../components/triage/ChatPanel.jsx'
import TriageSidebar from '../components/triage/TriageSidebar.jsx'

export default function Triage() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">
          <ChatPanel />
          <TriageSidebar />
        </div>
      </main>
    </>
  )
}
