import { MapPin, DollarSign, Zap, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    icon: MapPin,
    title: 'Local & Reliable',
    desc: 'We live and work right here in Omaha. Your neighbor is your handyman — accountable and always nearby.',
  },
  {
    icon: DollarSign,
    title: 'Fair Pricing',
    desc: 'Transparent quotes with no hidden fees. You know exactly what you\'re paying before any work begins.',
  },
  {
    icon: Zap,
    title: 'Quick Response',
    desc: 'Most requests booked within 48 hours. Because when something breaks, you shouldn\'t have to wait a week.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Work',
    desc: 'We stand behind every job. Careful craftsmanship and attention to detail on projects large and small.',
  },
]

export default function WhyUs() {
  return (
    <section className="relative py-28 sm:py-32">
      <div className="absolute inset-0 bg-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest text-brand-400 uppercase mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Nextdoor Difference
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-dark-400">
            More than a handyman — a neighbor you can trust with your home.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="text-center animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600/20 to-brand-600/5 border border-brand-500/10">
                <r.icon className="h-7 w-7 text-brand-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{r.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
