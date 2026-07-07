import './styles.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="bg-gradient-to-r from-brand-700 to-brand-500 text-white">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
      <div>
        <p class="text-xl font-semibold">Medisofto</p>
        <p class="text-sm text-brand-100">Clinical Care Center</p>
      </div>
      <div class="hidden gap-6 text-sm md:flex">
        <a href="#services" class="hover:text-brand-100">Services</a>
        <a href="#about" class="hover:text-brand-100">About</a>
        <a href="#contact" class="hover:text-brand-100">Contact</a>
      </div>
      <a href="#contact" class="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700">Book Visit</a>
    </nav>

    <div class="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
      <div class="max-w-2xl">
        <p class="mb-4 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm">Compassionate care, modern technology</p>
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Feel better with expert care that fits your life.</h1>
        <p class="mt-6 text-lg text-brand-50">From preventative visits to specialist support, our clinical team delivers thoughtful care with fast, convenient access.</p>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="#contact" class="rounded-full bg-white px-6 py-3 font-semibold text-brand-700 shadow-soft">Schedule appointment</a>
          <a href="#services" class="rounded-full border border-white/30 px-6 py-3 font-semibold text-white">Explore services</a>
        </div>
      </div>
      <div class="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
        <div class="rounded-2xl bg-white p-6 text-slate-800 shadow-soft">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Today&apos;s availability</p>
          <div class="mt-4 space-y-3">
            <div class="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span>Primary Care</span>
              <span class="font-semibold">2 open slots</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span>Cardiology</span>
              <span class="font-semibold">4 open slots</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span>Wellness Visit</span>
              <span class="font-semibold">1 open slot</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main>
    <section id="services" class="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div class="mb-10 max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Our services</p>
        <h2 class="mt-2 text-3xl font-semibold text-slate-900">Support for every stage of your health journey.</h2>
      </div>
      <div class="grid gap-6 md:grid-cols-3">
        <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-xl font-semibold">Primary Care</h3>
          <p class="mt-3 text-slate-600">Preventive checkups, chronic care management, and same-day support.</p>
        </article>
        <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-xl font-semibold">Specialty Consults</h3>
          <p class="mt-3 text-slate-600">Fast access to cardiology, pediatrics, and women&apos;s health specialists.</p>
        </article>
        <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 class="text-xl font-semibold">Virtual Care</h3>
          <p class="mt-3 text-slate-600">Secure video visits that keep your care connected from home.</p>
        </article>
      </div>
    </section>

    <section id="about" class="bg-white py-16">
      <div class="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Why patients choose us</p>
          <h2 class="mt-2 text-3xl font-semibold text-slate-900">Patient-first care built around trust and convenience.</h2>
        </div>
        <div class="space-y-5 text-slate-600">
          <p>Our care teams combine advanced diagnostics with a warm, welcoming approach so you can feel informed and confident.</p>
          <p>Flexible scheduling, digital intake, and clear follow-ups help your care stay seamless from the first call to the last appointment.</p>
        </div>
      </div>
    </section>

    <section id="contact" class="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div class="rounded-3xl bg-slate-900 px-8 py-10 text-white shadow-soft lg:px-12">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">Book your visit</p>
            <h2 class="mt-2 text-3xl font-semibold">Ready for a healthier tomorrow?</h2>
            <p class="mt-3 max-w-xl text-slate-300">Call our team or request an appointment online for compassionate care that meets your schedule.</p>
          </div>
          <a href="mailto:care@medisofto.com" class="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600">care@medisofto.com</a>
        </div>
      </div>
    </section>
  </main>
`;
