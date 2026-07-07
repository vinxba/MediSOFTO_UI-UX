# MediSOFTO — React + Tailwind

## Setup
```
npm install
npm run dev
```
Open the printed localhost URL. Routes: `/`, `/triage`, `/emergency`, `/patient`, `/doctor`.

## Structure
```
src/
  components/
    Header.jsx          marketing header (Landing, Triage)
    Footer.jsx           marketing footer (Landing)
    Sidebar.jsx           dashboard sidebar nav (Patient, Doctor)
    DemoNav.jsx          floating page switcher (safe to delete)
    landing/
      Hero.jsx
      Specialties.jsx
    triage/
      ChatPanel.jsx
      TriageSidebar.jsx   composes the widgets below
      TriageProgress.jsx
      UrgencyCard.jsx
      SuggestedPathways.jsx
      AvailableSpecialists.jsx
      Disclaimer.jsx
    emergency/
      EmergencyHeader.jsx
      SosButton.jsx
      LocationStatus.jsx
      QuickActions.jsx
      LiveMap.jsx
    patient/
      HealthScoreCard.jsx
      ActionRequired.jsx
      VitalsRow.jsx
      MedicalTimeline.jsx
      UpcomingAppointments.jsx
    doctor/
      PatientQueue.jsx
      AiInsight.jsx
      TodaySchedule.jsx
      RevenueCard.jsx
      RecentEmrFiles.jsx
  pages/
    Landing.jsx           Header + Hero + Specialties + Footer
    Triage.jsx             Header + ChatPanel + TriageSidebar
    Emergency.jsx          EmergencyHeader + Sos/Location/Actions/Map
    PatientDashboard.jsx   Sidebar + patient widgets
    DoctorDashboard.jsx    Sidebar + doctor widgets
  App.jsx                  routes
  main.jsx                 entry point
```

Each page is a thin composition layer — all real content lives in its own component file, so you can edit or restyle pieces (e.g. `VitalsRow.jsx`) without touching the rest of the page.
