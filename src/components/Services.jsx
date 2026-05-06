import { Users, Briefcase, FileCheck, Compass } from 'lucide-react'

const services = [
  {
    icon: <Users size={28} />,
    title: 'Recruitment Services',
    desc: 'End-to-end recruitment for overseas jobs — we source, screen, and shortlist candidates for international employers across multiple industries.',
    bg: 'bg-white',
    accent: 'text-blue-600',
    iconBg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: <Briefcase size={28} />,
    title: 'HR Consultancy',
    desc: 'Expert HR advisory services to help both candidates and businesses navigate the overseas employment landscape effectively and compliantly.',
    bg: 'bg-blue-50',
    accent: 'text-indigo-600',
    iconBg: 'bg-indigo-100',
    border: 'border-indigo-100',
  },
  {
    icon: <FileCheck size={28} />,
    title: 'Visa Assistance',
    desc: 'Complete visa processing support including document preparation, attestation, medical tests, and embassy coordination for a hassle-free experience.',
    bg: 'bg-white',
    accent: 'text-teal-600',
    iconBg: 'bg-teal-50',
    border: 'border-teal-100',
  },
  {
    icon: <Compass size={28} />,
    title: 'Career Guidance',
    desc: 'Personalized career counseling to help you identify the right overseas opportunities matching your skills, goals, and preferred destinations.',
    bg: 'bg-blue-50',
    accent: 'text-green-600',
    iconBg: 'bg-green-100',
    border: 'border-green-100',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-green-50 text-green-600 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Core Services
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Comprehensive solutions designed to make your international career transition smooth and successful.
          </p>
        </div>

        {/* Service Strips */}
        <div className="flex flex-col gap-0 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          {services.map((s, i) => (
            <div
              key={i}
              className={`${s.bg} border-b last:border-b-0 ${s.border} flex flex-col sm:flex-row items-start sm:items-center gap-5 px-6 sm:px-10 py-7 group hover:shadow-md hover:z-10 relative transition-all duration-300`}
            >
              {/* Icon */}
              <div
                className={`flex-shrink-0 w-14 h-14 rounded-2xl ${s.iconBg} ${s.accent} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
              >
                {s.icon}
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className={`font-poppins font-semibold text-lg text-gray-900 mb-1 group-hover:${s.accent} transition-colors`}>
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>

              {/* Arrow indicator */}
              <div className={`hidden sm:flex flex-shrink-0 w-9 h-9 rounded-full ${s.iconBg} ${s.accent} items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
