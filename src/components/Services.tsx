import { Wrench, Armchair, Paintbrush, Construction, Lightbulb, Settings } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Home Repairs',
    desc: 'From leaky faucets to squeaky doors — no repair is too small. We handle the everyday fixes that keep your home running smoothly.',
  },
  {
    icon: Armchair,
    title: 'Furniture Assembly',
    desc: 'Save yourself the frustration. We assemble desks, shelving, beds, and more — quickly and correctly the first time.',
  },
  {
    icon: Paintbrush,
    title: 'Painting',
    desc: 'Interior touch-ups, accent walls, or full room makeovers. Clean lines, quality prep, and a professional finish every time.',
  },
  {
    icon: Construction,
    title: 'Drywall Repair',
    desc: 'Holes, cracks, or water damage — we patch, sand, and finish drywall so it looks like the damage never happened.',
  },
  {
    icon: Lightbulb,
    title: 'Fixture Installation',
    desc: 'Ceiling fans, light fixtures, towel bars, smart thermostats — installed safely and looking great.',
  },
  {
    icon: Settings,
    title: 'General Maintenance',
    desc: 'Seasonal tune-ups, caulking, weather-stripping, and preventative care to protect your home investment.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest text-brand-400 uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-dark-400">
            Reliable handyman services for every corner of your home. One call handles it all.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-7 hover:bg-white/[0.04] hover:border-brand-500/20 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 group-hover:bg-brand-600/20 transition-colors">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
