import React from 'react';

// STYLING PRESET: For a modern neon hover glow
const premiumGlow = "hover:shadow-[0_0_40px_rgba(124,58,237,0.15)] transition-all duration-300 hover:border-violet-500/40";

export default function DevPulsePremiumLanding() {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans antialiased selection:bg-violet-500 selection:text-white">
      
      {/* 🟣 NAVIGATION BAR (Clean & Dev-Centric) */}
      <nav className="sticky top-0 z-50 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-900/80">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Visual Logo Placeholder */}
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              <span className="font-bold text-white text-lg">⚡</span>
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">Dev<span className="text-violet-400">Pulse</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#how-it-works" className="hover:text-violet-400 transition-colors">How It Works</a>
            <a href="#features" className="hover:text-violet-400 transition-colors">Integrations</a>
            <a href="#docs" className="hover:text-violet-400 transition-colors">Docs</a>
          </div>
          <button className="rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-zinc-200 ring-1 ring-zinc-800 hover:bg-zinc-800 hover:ring-zinc-700 transition-all">
            Dashboard
          </button>
        </div>
      </nav>

      {/* 🟣 SECTION 1: HERO (THE HOOK) */}
      <header className="relative overflow-hidden py-28 sm:py-36 bg-gradient-to-b from-zinc-900 via-[#09090B] to-[#09090B] border-b border-zinc-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
          
          {/* Subtle Dev Badge */}
          <span className="inline-flex items-center rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-400 ring-1 ring-inset ring-violet-500/20 mb-8 uppercase tracking-widest">
            Git Commits → Clean Standups in 1-Click
          </span>

          {/* Main Headline */}
          <h1 className="text-5xl font-extrabold tracking-tighter text-white sm:text-7xl max-w-4xl leading-[0.95]">
            Automate your standups. <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Focus entirely on code.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 text-xl leading-8 text-zinc-400 max-w-2xl font-light">
            Stop wasting 15 minutes every morning trying to recall yesterday's tasks. DevPulse tracks your Git activity to write clear, polished standup reports instantly.
          </p>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            <button className="w-full sm:w-auto rounded-xl bg-violet-600 px-10 py-4 text-base font-semibold text-white shadow-[0_10px_40px_rgba(124,58,237,0.3)] hover:bg-violet-500 transition-all duration-200 hover:-translate-y-1">
              Connect GitHub & Free Trial
            </button>
            <button className="w-full sm:w-auto rounded-xl bg-zinc-950 px-10 py-4 text-base font-semibold text-zinc-200 shadow-md ring-1 ring-zinc-800 hover:bg-zinc-900 transition-all duration-200">
              View Sample Reports
            </button>
          </div>
        </div>
      </header>

      {/* 🟣 SECTION 2: THE VISUAL DEMO (Before vs. After) */}
      <section className="py-24 bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-violet-400 uppercase tracking-widest">Instant Magic</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Messy Code to Clear Communication
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Box: Messy Git Log */}
            <div className={`bg-zinc-950 p-8 rounded-3xl border border-zinc-800 relative ${premiumGlow}`}>
              <span className="absolute top-4 right-4 text-[10px] font-bold uppercase text-red-400 bg-red-950/50 px-3 py-1 rounded-full border border-red-900/30">
                RAW GIT HISTORY
              </span>
              <div className="space-y-4 font-mono text-xs text-zinc-500">
                <p><span className="text-red-500">commit 9c2a381</span> - fix: annoying bug in login component</p>
                <p><span className="text-red-500">commit 4f9e110</span> - feat: add helper logic, temporary fix</p>
                <p><span className="text-red-500">commit 1a8b27c</span> - wip: styling stuff, forgot what i did here</p>
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-zinc-900 pt-6">
                <span className="h-7 w-7 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 font-bold">✕</span>
                <p className="text-sm text-zinc-400">Managers don't understand this technical language.</p>
              </div>
            </div>

            {/* Right Box: The AI-Generated Standup Report */}
            <div className={`bg-zinc-950 p-8 rounded-3xl border border-violet-500/20 relative ${premiumGlow}`}>
              <span className="absolute top-4 right-4 text-[10px] font-bold uppercase text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-900/30">
                DEVPULSE SLACK UPDATE
              </span>
              <div className="space-y-4 font-sans">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-xs">💬</div>
                  <span className="font-bold text-sm text-zinc-200">#engineering-standup</span>
                </div>
                <div className="text-sm space-y-2 text-zinc-300 bg-zinc-900/50 p-4 rounded-xl border border-zinc-850">
                  <p className="font-bold text-violet-400">What I did yesterday:</p>
                  <p>✅ Debugged and resolved the user authentication loop on the login screen.</p>
                  <p>✅ Integrated custom middleware to handle state validation.</p>
                  <p>✅ Refactored the dashboard CSS parameters for consistent responsiveness.</p>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-zinc-900 pt-4">
                <span className="h-7 w-7 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold">✓</span>
                <p className="text-sm text-emerald-300 font-medium">Professional, stakeholder-ready update.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🟣 SECTION 3: HOW IT WORKS STEPPER (Visual Flow) */}
      <section id="how-it-works" className="py-24 sm:py-32 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-base font-semibold leading-7 text-violet-400 uppercase tracking-widest mb-2">The Process</h2>
          <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-16">Three Steps to Freedom</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            
            {/* Step 1 */}
            <div className="bg-[#09090B] p-10 rounded-3xl border border-zinc-900 flex flex-col items-center hover:border-violet-500/20 transition-all">
              <div className="h-20 w-20 rounded-2xl bg-violet-600/10 ring-1 ring-violet-500/30 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(124,58,237,0.1)]">
                <span className="text-4xl text-violet-400">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. Connect Integrations</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Authenticate securely with your GitHub, GitLab, or Jira configurations with 1-click.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#09090B] p-10 rounded-3xl border border-zinc-900 flex flex-col items-center hover:border-fuchsia-500/20 transition-all">
              <div className="h-20 w-20 rounded-2xl bg-fuchsia-600/10 ring-1 ring-fuchsia-500/30 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(217,70,239,0.1)]">
                <span className="text-4xl text-fuchsia-400">🧠</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. AI Processes Logs</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Our model converts branch updates and sparse developer notes into professional text.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#09090B] p-10 rounded-3xl border border-zinc-900 flex flex-col items-center hover:border-pink-500/20 transition-all">
              <div className="h-20 w-20 rounded-2xl bg-pink-600/10 ring-1 ring-pink-500/30 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(236,72,153,0.1)]">
                <span className="text-4xl text-pink-400">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. Sync to Slack</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                Receive, modify, and post your status update automatically into your workspace.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 🟣 SECTION 4: INTEGRATION ECOSYSTEM TRUST BADGES */}
      <section id="features" className="py-20 bg-[#09090B] border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-10">Plays Nice with Your Entire Toolchain</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-45 items-center justify-center max-w-3xl mx-auto">
            <div className="flex justify-center text-2xl font-bold text-zinc-400">GitHub</div>
            <div className="flex justify-center text-2xl font-bold text-zinc-400">Jira</div>
            <div className="flex justify-center text-2xl font-bold text-zinc-400">Slack</div>
            <div className="flex justify-center text-2xl font-bold text-zinc-400">GitLab</div>
          </div>
        </div>
      </section>

      {/* 🟣 SECTION 5: CALL TO ACTION (THE CONVERSION) */}
      <section className="relative overflow-hidden bg-gradient-to-t from-zinc-900 to-[#09090B] border-t border-zinc-900 py-28 sm:py-36">
        <div className="mx-auto max-w-4xl text-center px-6 relative z-10">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl max-w-3xl leading-[1.05] mx-auto">
            Ready to delete manual status updates?
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-zinc-400 font-light">
            Keep your product managers aligned, keep your metrics clear, and stay in the coding zone.
          </p>
          <div className="mt-12 flex items-center justify-center">
            <button className="rounded-xl bg-white px-10 py-4 text-base font-semibold text-zinc-950 shadow-md hover:bg-zinc-100 transition-all duration-200">
              Integrate with GitHub
            </button>
          </div>
        </div>
      </section>

      {/* 🟣 FOOTER */}
      <footer className="py-12 bg-[#09090B] border-t border-zinc-900 text-center text-zinc-600 text-sm">
        &copy; {new Date().getFullYear()} DevPulse Corp. All rights reserved. Built with love for code.
      </footer>

    </div>
  );
}