import { useEffect, useRef } from 'react'
import {
  ClipboardList,
  UserCheck,
  FileText,
  Building2,
  Plane,
} from 'lucide-react'

const steps = [
  {
    icon: <ClipboardList size={24} />,
    title: 'Submit Your Details',
    desc: 'Fill out our inquiry form with your skills, experience, and desired country. Our team receives your application instantly.',
    color: 'from-blue-500 to-blue-600',
    lightBg: 'bg-blue-50',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
    num: '01',
  },
  {
    icon: <UserCheck size={24} />,
    title: 'Profile Review',
    desc: 'Our expert HR consultants evaluate your qualifications, work experience, and overseas job suitability with a thorough assessment.',
    color: 'from-indigo-500 to-indigo-600',
    lightBg: 'bg-indigo-50',
    border: 'border-indigo-200',
    dot: 'bg-indigo-500',
    num: '02',
  },
  {
    icon: <FileText size={24} />,
    title: 'Documentation',
    desc: 'We provide step-by-step guidance for all required paperwork — passport, attestations, medical tests, and visa applications.',
    color: 'from-violet-500 to-violet-600',
    lightBg: 'bg-violet-50',
    border: 'border-violet-200',
    dot: 'bg-violet-500',
    num: '03',
  },
  {
    icon: <Building2 size={24} />,
    title: 'Employer Matching',
    desc: 'We connect you with verified overseas employers aligned with your skills, ensuring the best job placement opportunities.',
    color: 'from-teal-500 to-teal-600',
    lightBg: 'bg-teal-50',
    border: 'border-teal-200',
    dot: 'bg-teal-500',
    num: '04',
  },
  {
    icon: <Plane size={24} />,
    title: 'Deployment',
    desc: 'Congratulations! You\'re ready for your overseas career. We assist with final preparations and ensure a smooth departure.',
    color: 'from-green-500 to-green-600',
    lightBg: 'bg-green-50',
    border: 'border-green-200',
    dot: 'bg-green-500',
    num: '05',
  },
]

export default function Journey() {
  const itemRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('step-visible')
            entry.target.classList.remove('step-hidden')
          }
        })
      },
      { threshold: 0.2 }
    )

    itemRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="journey" className="py-20 bg-white px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-50 text-blue-600 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Your Path to Success
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How Your Journey Works
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            A clear, structured 5-step process that takes you from inquiry to overseas placement.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[28px] sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-teal-300 to-green-300 transform sm:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {steps.map((step, i) => {
              const isRight = i % 2 === 1
              return (
                <div
                  key={i}
                  ref={(el) => (itemRefs.current[i] = el)}
                  className={`step-hidden relative flex items-start gap-6 sm:gap-0 ${
                    isRight ? 'sm:flex-row-reverse' : 'sm:flex-row'
                  }`}
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  {/* Card — desktop left/right */}
                  <div className={`flex-1 ${isRight ? 'sm:pl-10' : 'sm:pr-10'} pl-14 sm:pl-0`}>
                    <div
                      className={`group relative border ${step.border} ${step.lightBg} rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-default`}
                    >
                      {/* Step number */}
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                        >
                          {step.icon}
                        </div>
                        <span className="font-poppins font-bold text-3xl text-gray-100 select-none">
                          {step.num}
                        </span>
                      </div>
                      <h3 className="font-poppins font-semibold text-gray-900 text-lg mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Dot on timeline */}
                  <div className="absolute left-[20px] sm:left-1/2 sm:-translate-x-1/2 top-6 z-10">
                    <div
                      className={`w-5 h-5 rounded-full ${step.dot} border-4 border-white shadow-md`}
                    />
                  </div>

                  {/* Spacer for alternating side */}
                  <div className="hidden sm:block flex-1" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
