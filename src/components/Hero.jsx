import { ArrowDown, Globe, Star, Users, BriefcaseBusiness, ShieldCheck } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white px-4"
    >
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-700/30 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-green-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-5 py-2 text-sm font-medium mb-8 animate-pulse-soft">
          <ShieldCheck size={15} className="text-green-400" />
          <span className="text-blue-100">
            Licensed Overseas Employment Promoters — 0947 / RWP
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-poppins text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Connecting Pakistani Talent To{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
            Global Careers
          </span>
        </h1>

        {/* Description */}
        <p className="text-blue-200 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Hussain & Co. is a trusted overseas employment agency based in Rawalpindi,
          helping skilled professionals secure rewarding opportunities across the Gulf
          and international markets with complete recruitment and visa assistance.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#contact"
            className="px-8 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white font-semibold rounded-full shadow-lg hover:shadow-green-500/30 transition-all duration-300 text-base"
          >
            Apply For Overseas Jobs
          </a>

          <a
            href="#services"
            className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-full backdrop-blur transition-all duration-300 text-base"
          >
            Explore Our Services
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-6 justify-center mb-14">
          {[
            {
              icon: <Users size={18} />,
              value: '5000+',
              label: 'Candidates Assisted',
            },
            {
              icon: <Globe size={18} />,
              value: '10+',
              label: 'Countries Served',
            },
            {
              icon: <BriefcaseBusiness size={18} />,
              value: '15+',
              label: 'Industries Covered',
            },
            {
              icon: <Star size={18} />,
              value: '10+',
              label: 'Years Experience',
            },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-5 py-3 hover:bg-white/15 transition-all duration-300"
            >
              <div className="text-green-400">{s.icon}</div>

              <div className="text-left">
                <div className="font-poppins font-bold text-xl text-white">
                  {s.value}
                </div>

                <div className="text-blue-300 text-xs tracking-wide">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center text-blue-300 hover:text-white transition-colors duration-300"
        >
          <span className="text-xs tracking-[0.2em] uppercase mb-2">
            Scroll Down
          </span>

          <ArrowDown
            size={18}
            className="animate-bounce"
          />
        </a>
      </div>
    </section>
  )
}