import { Briefcase, MapPin, Phone, ArrowUp, Building2 } from 'lucide-react'

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-blue-950 text-white px-4 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main footer content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                <Briefcase size={20} className="text-white" />
              </div>

              <div>
                <div className="font-poppins font-bold text-base text-white leading-tight">
                  Hussain & Co.
                </div>
                <div className="text-[11px] text-blue-300 tracking-wider uppercase">
                  Overseas Employment Promoters
                </div>
              </div>
            </div>

            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              Trusted overseas employment consultants in Rawalpindi helping skilled Pakistani
              professionals connect with verified Gulf employers and international career opportunities.
            </p>

            {/* License Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-xl px-4 py-2">
              <Building2 size={15} className="text-green-400" />
              <span className="text-xs text-blue-100 tracking-wide">
                License No. 0947 / RWP
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5 text-sm uppercase tracking-[0.2em]">
              Quick Links
            </h4>

            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Opportunities', href: '#opportunities' },
                { label: 'Contact Us', href: '#contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-blue-300 hover:text-white text-sm transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 group-hover:w-3 transition-all duration-300" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-white mb-5 text-sm uppercase tracking-[0.2em]">
              Contact Information
            </h4>

            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3 text-blue-200 text-sm leading-relaxed">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-green-400" />
                </div>

                <span>
                  343/B-1, Flat No. 02, 1st Floor,
                  <br />
                  United Plaza, Satellite Town,
                  <br />
                  Rawalpindi, Pakistan
                </span>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-green-400" />
                </div>

                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+92514413854"
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                  >
                    051-4413854
                  </a>

                  <a
                    href="tel:+923335213902"
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                  >
                    0333-5213902
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <FacebookIcon size={16} />
                </div>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white text-sm transition-colors leading-relaxed"
                >
                  Hussain & Co. Overseas Employment
                </a>
              </li>
            </ul>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/923335213902"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left">
            <p className="font-poppins text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-green-400 mb-1">
              "Connecting Talent With Global Opportunities"
            </p>

            <p className="text-blue-400 text-xs">
              © {new Date().getFullYear()} Hussain & Co. All rights reserved.
            </p>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-blue-300 hover:text-white transition-all duration-300 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}