export default function Home() {
  const faqs = [
    {
      q: 'How does the playbook timer work?',
      a: 'Each step in your incident playbook gets a timer. As your team works through the runbook, times are recorded automatically and compared against your SLA targets to surface bottlenecks instantly.'
    },
    {
      q: 'Can I integrate with PagerDuty or Opsgenie?',
      a: 'Yes. Incident Playbook Timer Tracker supports inbound webhooks from PagerDuty, Opsgenie, and any tool that can send HTTP POST events, so incidents auto-populate without manual entry.'
    },
    {
      q: 'Is there a free trial?',
      a: 'Every new account gets a 14-day free trial with full access. No credit card required until you decide to subscribe.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SRE &amp; DevOps Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Guessing Where Incidents Slow Down
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Time every step of your incident response playbooks, spot bottlenecks in real time, and ship analytics that actually improve MTTR.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $59/mo
        </a>
        <p className="text-xs text-[#8b949e] mt-3">14-day free trial · No credit card required</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '⏱', title: 'Step-level Timers', desc: 'Automatic timestamps for every playbook action.' },
          { icon: '📊', title: 'Bottleneck Analytics', desc: 'See exactly which steps blow your SLA budget.' },
          { icon: '🔗', title: 'Webhook Integrations', desc: 'Auto-ingest from PagerDuty, Opsgenie, and more.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$59</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · unlimited incidents</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              'Unlimited playbooks & incidents',
              'Real-time step timers',
              'Team performance analytics',
              'Webhook integrations',
              'Slack & email alerts',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Incident Playbook Timer Tracker. All rights reserved.
      </footer>
    </main>
  )
}
