import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-28 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-dark-950 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-brand-600)_0%,_transparent_70%)] opacity-[0.07]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 animate-fade-up">
          Ready to Check Off
          <br />
          <span className="bg-gradient-to-r from-brand-400 to-brand-500 bg-clip-text text-transparent">
            That To-Do List?
          </span>
        </h2>
        <p className="mx-auto max-w-xl text-lg text-dark-400 mb-10 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Give us a call or send an email. We'll provide a free estimate and get
          your project on the schedule — usually within 48 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <a
            href="tel:+14027090417"
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/25 hover:bg-brand-500 hover:shadow-brand-500/30 hover:-translate-y-0.5 transition-all"
          >
            <Phone className="h-5 w-5" />
            (402) 709-0417
            <ArrowRight className="h-4 w-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="mailto:ahandymannextdoor@gmail.com"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-dark-200 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all"
          >
            Email Us
          </a>
        </div>
      </div>
    </section>
  )
}
