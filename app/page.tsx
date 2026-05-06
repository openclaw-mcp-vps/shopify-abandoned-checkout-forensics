export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Shopify Checkout Analytics
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Find why customers abandon at checkout
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Heatmaps, form field analytics, and payment failure tracking pinpoint exactly where your Shopify store loses revenue — and why.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Free Trial — $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] px-8 py-3 rounded-lg hover:border-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { stat: '23%', label: 'Avg. recovery rate' },
            { stat: '< 5min', label: 'Setup time' },
            { stat: '100%', label: 'Shopify native' }
          ].map(({ stat, label }) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: '🔥', title: 'Checkout Heatmaps', desc: 'See exactly where users hesitate, rage-click, or drop off on every checkout step.' },
            { icon: '📋', title: 'Form Field Analytics', desc: 'Identify which fields cause friction — address, card number, promo codes.' },
            { icon: '💳', title: 'Payment Failure Tracking', desc: 'Capture declined card reasons, gateway errors, and retry behavior in real time.' }
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-2xl mb-3">{icon}</div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited checkout event tracking',
              'Heatmaps for all checkout steps',
              'Form field drop-off analytics',
              'Payment failure breakdown',
              'Shopify webhook + Admin API sync',
              'Email digest reports'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">7-day free trial · No credit card required</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Shopify store?',
              a: 'You install a lightweight Shopify app that registers webhooks and uses the Admin API. A tracking snippet is injected via Checkout Extensibility — no theme edits needed.'
            },
            {
              q: 'Will it slow down my checkout?',
              a: 'No. The tracking script loads asynchronously and is under 4 KB. It has zero impact on checkout performance or Core Web Vitals.'
            },
            {
              q: 'What Shopify plans are supported?',
              a: 'All Shopify plans are supported. Checkout Extensibility features require Shopify Plus, but core abandonment tracking works on all plans.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Checkout Forensics · Built for Shopify stores
      </footer>
    </main>
  )
}
