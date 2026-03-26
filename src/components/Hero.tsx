import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-950)_0%,_transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-500/8 rounded-full blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-950/50 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur-sm mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
          Your Neighbor&nbsp;&middot;&nbsp;Omaha, NE
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6" style={{ animationDelay: '0.1s' }}>
          Your Neighborhood
          <br />
          <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 bg-clip-text text-transparent">
            Handyman
          </span>
        </h1>

        {/* Sub */}
        <p className="animate-fade-up mx-auto max-w-2xl text-lg sm:text-xl text-dark-400 leading-relaxed mb-10" style={{ animationDelay: '0.2s' }}>
          From quick fixes to full home repairs&nbsp;&mdash; Dwayne Marco and the
          Handyman Nextdoor team keep Omaha homes in top shape with honest work
          and fair prices.
        </p>

        {/* CTA row */}
        <div className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.3s' }}>
          <a
            href="tel:+14027090417"
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 hover:bg-brand-500 hover:shadow-brand-500/30 hover:-translate-y-0.5 transition-all"
          >
            <Phone className="h-5 w-5" />
            Call Now
            <ArrowRight className="h-4 w-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-dark-200 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all"
          >
            View Services
          </a>
        </div>

        {/* Trust bar */}
        <div className="animate-fade-in mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-dark-500" style={{ animationDelay: '0.5s' }}>
          <span className="flex items-center gap-1.5">
            <span className="text-brand-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            5-Star Rated
          </span>
          <span className="hidden sm:inline text-dark-700">|</span>
          <span>Locally Owned &amp; Operated</span>
          <span className="hidden sm:inline text-dark-700">|</span>
          <span>Serving Omaha Since 2015</span>
        </div>
      </div>
    </section>
  )
}
