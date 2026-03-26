import { Hammer, Award, Clock, Users } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/40 to-dark-950" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/5 rounded-full blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Avatar / Visual */}
          <div className="animate-fade-up">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br from-brand-600/20 via-dark-800 to-dark-900 border border-white/5 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-600/20 border border-brand-500/20">
                    <Hammer className="h-12 w-12 text-brand-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">Dwayne Marco</p>
                  <p className="text-brand-400 font-medium">Owner &amp; Lead Handyman</p>
                </div>
              </div>

              {/* Floating stats */}
              <div className="absolute -bottom-4 -right-4 sm:right-4 lg:-right-4 rounded-2xl bg-dark-800/90 backdrop-blur-xl border border-white/10 px-5 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/20">
                    <Award className="h-5 w-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">10+</p>
                    <p className="text-xs text-dark-400">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Copy */}
          <div className="animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <span className="inline-block text-sm font-semibold tracking-widest text-brand-400 uppercase mb-4">
              Meet Dwayne
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              Your Omaha
              <br />
              Handyman
            </h2>
            <div className="space-y-4 text-dark-400 leading-relaxed">
              <p>
                Dwayne Marco has been fixing, building, and improving homes across
                Omaha for over a decade. What started as helping neighbors with
                weekend projects grew into <strong className="text-dark-200">Handyman Nextdoor</strong> — a
                full-service handyman business built on trust, quality, and community.
              </p>
              <p>
                Based right here in Omaha, Dwayne treats every home like his own. No
                job is too small, and no shortcut is worth taking. Whether it's a
                leaky faucet, a fresh coat of paint, or a full honey-do list — he
                shows up on time, communicates clearly, and gets it done right.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
                <Clock className="h-5 w-5 text-brand-400 shrink-0" />
                <span className="text-sm text-dark-300">On-Time, Every Time</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
                <Users className="h-5 w-5 text-brand-400 shrink-0" />
                <span className="text-sm text-dark-300">Community First</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
