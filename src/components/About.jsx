import { Shield, Globe, Briefcase, Users } from 'lucide-react';

const highlights = [
  {
    icon: <Globe size={18} />,
    text: 'Serving Gulf Employment Markets',
  },
  {
    icon: <Shield size={18} />,
    text: 'Licensed Overseas Recruitment',
  },
  {
    icon: <Briefcase size={18} />,
    text: 'Trusted Employer Connections',
  },
  {
    icon: <Users size={18} />,
    text: 'Thousands of Successful Placements',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden bg-[#080C10] text-white px-6"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,76,0.7) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(26,92,69,0.9) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            WHO WE ARE
          </p>

          <h2
            className="text-white mb-5"
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Your Trusted Partner for{' '}
            <span className="gold-text">
              Overseas Employment
            </span>
          </h2>

          <div className="section-divider mb-7" />

          <p
            className="text-[rgba(248,244,238,0.65)] max-w-3xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.25rem',
            }}
          >
            Hussain & Co. is a licensed overseas employment promoter based in
            Rawalpindi, Pakistan, dedicated to connecting skilled Pakistani
            professionals with trusted Gulf employers. We provide complete
            recruitment support — from documentation and visa processing to
            deployment and career guidance.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(201,168,76,0.12)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
              }}
            >
              {/* Top Accent */}
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, #C9A84C, transparent)',
                }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(201,168,76,0.18), rgba(201,168,76,0.05))',
                  border: '1px solid rgba(201,168,76,0.2)',
                }}
              >
                <div className="text-[#C9A84C]">
                  {item.icon}
                </div>
              </div>

              {/* Text */}
              <p
                className="text-[rgba(248,244,238,0.75)] leading-relaxed"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.05rem',
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}