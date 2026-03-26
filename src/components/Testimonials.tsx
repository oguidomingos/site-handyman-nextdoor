import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'Dwayne replaced our kitchen faucet and fixed a sticking door in the same visit. On time, friendly, and the pricing was exactly what he quoted. Already booked him for our next project!',
    role: 'Homeowner · Dundee',
  },
  {
    name: 'James T.',
    text: 'I had three different things on my to-do list that I kept putting off. Called Handyman Nextdoor and Dwayne knocked them all out in one afternoon. Professional and efficient.',
    role: 'Homeowner · Millard',
  },
  {
    name: 'Lisa K.',
    text: 'We needed drywall repair after a plumbing leak. You can\'t even tell there was damage — the finish is seamless. Highly recommend for anyone in the Omaha area.',
    role: 'Homeowner · Benson',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 sm:py-32">
      <div className="absolute inset-0 bg-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest text-brand-400 uppercase mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            What Our Neighbors Say
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-7 hover:bg-white/[0.04] hover:border-brand-500/15 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-brand-400 text-brand-400"
                  />
                ))}
              </div>

              <p className="text-dark-300 leading-relaxed text-sm mb-6">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600/15 text-brand-400 text-sm font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-dark-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
