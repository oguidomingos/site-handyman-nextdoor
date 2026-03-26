import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const details = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(402) 709-0417',
    href: 'tel:+14027090417',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'ahandymannextdoor@gmail.com',
    href: 'mailto:ahandymannextdoor@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '3346 S 82nd St, Omaha NE 68124',
    href: 'https://maps.google.com/?q=3346+S+82nd+St+Omaha+NE+68124',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat · 8 AM – 6 PM',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/40 to-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest text-brand-400 uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact Us
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-lg text-dark-400">
            Have a question or ready to book? Reach out — we'd love to hear from you.
          </p>
        </div>

        <div className="mx-auto max-w-3xl grid gap-5 sm:grid-cols-2">
          {details.map((d, i) => {
            const inner = (
              <div
                className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:bg-white/[0.04] hover:border-brand-500/15 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 group-hover:bg-brand-600/20 transition-colors">
                  <d.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-1">
                    {d.label}
                  </p>
                  <p className="text-base font-medium text-white break-all sm:break-normal">
                    {d.value}
                  </p>
                </div>
              </div>
            )

            return d.href ? (
              <a key={d.label} href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <div key={d.label}>{inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
