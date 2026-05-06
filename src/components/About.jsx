import { Award, MapPin, Shield, TrendingUp } from 'lucide-react'

const highlights = [
  { icon: <MapPin size={18} />, text: 'Based in Rawalpindi, Pakistan' },
  { icon: <Shield size={18} />, text: 'Licensed & Verified Agency' },
  { icon: <Award size={18} />, text: 'Decade of Industry Experience' },
  { icon: <TrendingUp size={18} />, text: 'Thousands of Successful Placements' },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white px-4 relative overflow-hidden">
      {/* decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="inline-block bg-white/10 border border-white/20 text-blue-200 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          Who We Are
        </span>

        <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-white mb-6">
          Your Trusted Partner for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
            Overseas Careers
          </span>
        </h2>

        <p className="text-blue-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-12">
          Best HR Consultancy Pakistan is a professional HR and overseas placement agency headquartered
          in Rawalpindi. We specialize in connecting Pakistani talent with international employers,
          offering end-to-end support from documentation to deployment.
        </p>

        {/* Highlights grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-4 py-5 hover:bg-white/15 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-md">
                {h.icon}
              </div>
              <span className="text-blue-100 text-sm font-medium leading-tight text-center">{h.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
