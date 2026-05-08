import { useState } from 'react'
import { Send, Phone, MapPin, CheckCircle, Building2 } from 'lucide-react'

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}

const COUNTRIES = [
  'Saudi Arabia',
  'UAE',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Oman',
  'Malaysia',
  'South Korea',
  'Japan',
  'Germany',
  'Canada',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    country: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}

    if (!form.name.trim()) errs.name = 'Name is required'

    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    else if (!/^[\d\s+\-()]{7,15}$/.test(form.phone.trim())) {
      errs.phone = 'Please enter a valid phone number'
    }

    if (!form.country) errs.country = 'Please select a country'

    if (!form.message.trim()) errs.message = 'Message is required'

    return errs
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })

    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const errs = validate()

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSubmitted(true)

    const text = encodeURIComponent(
      `Hello Hussain & Co.\n\nName: ${form.name}\nPhone: ${form.phone}\nInterested Country: ${form.country}\nMessage: ${form.message}`
    )

    setTimeout(() => {
      window.open(`https://wa.me/923335213902?text=${text}`, '_blank')
    }, 800)
  }

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden bg-[#080C10]"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,76,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#C9A84C] text-xs tracking-[0.3em] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            CONTACT OUR TEAM
          </p>

          <h2
            className="text-white text-3xl md:text-5xl font-semibold mb-5"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Begin Your <span className="gold-text">Global Career</span>
          </h2>

          <div className="section-divider mb-6" />

          <p
            className="text-[rgba(248,244,238,0.6)] max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.2rem',
            }}
          >
            Connect with Hussain & Co. and take the next step toward
            international employment opportunities with trusted guidance and
            professional support.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Side */}
          <div className="lg:col-span-2">
            <div
              className="h-full rounded-3xl p-8 flex flex-col"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(18px)',
                border: '1px solid rgba(201,168,76,0.15)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
              }}
            >
              {/* Company */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
                      border: '1px solid rgba(201,168,76,0.25)',
                    }}
                  >
                    <Building2 size={24} className="text-[#C9A84C]" />
                  </div>

                  <div>
                    <h3
                      className="text-white text-xl"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      Hussain & Co.
                    </h3>

                    <p className="text-[#C9A84C] text-xs tracking-[0.2em]">
                      LICENSE NO. 0947 / RWP
                    </p>
                  </div>
                </div>

                <p
                  className="text-[rgba(248,244,238,0.55)] leading-relaxed"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.05rem',
                  }}
                >
                  Trusted overseas employment consultants helping Pakistani
                  professionals secure rewarding Gulf career opportunities with
                  verified employers.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="flex flex-col gap-5">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.18)',
                    }}
                  >
                    <MapPin size={18} className="text-[#C9A84C]" />
                  </div>

                  <div>
                    <div
                      className="text-white text-sm mb-1"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      Office Address
                    </div>

                    <div className="text-[rgba(248,244,238,0.6)] text-sm leading-relaxed">
                      343/B-1, Flat No. 02,
                      <br />
                      1st Floor, United Plaza,
                      <br />
                      Satellite Town, Rawalpindi
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.18)',
                    }}
                  >
                    <Phone size={18} className="text-[#C9A84C]" />
                  </div>

                  <div>
                    <div
                      className="text-white text-sm mb-1"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      Contact Numbers
                    </div>

                    <div className="flex flex-col gap-1">
                      <a
                        href="tel:0514413854"
                        className="text-[rgba(248,244,238,0.6)] text-sm hover:text-[#E8C96A] transition-colors"
                      >
                        051-4413854
                      </a>

                      <a
                        href="tel:0514420425"
                        className="text-[rgba(248,244,238,0.6)] text-sm hover:text-[#E8C96A] transition-colors"
                      >
                        051-4420425
                      </a>

                      <a
                        href="tel:03335213902"
                        className="text-[rgba(248,244,238,0.6)] text-sm hover:text-[#E8C96A] transition-colors"
                      >
                        0333-5213902
                      </a>
                    </div>
                  </div>
                </div>

                {/* Facebook */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.18)',
                    }}
                  >
                    <FacebookIcon size={18} />
                  </div>

                  <div>
                    <div
                      className="text-white text-sm mb-1"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      Agency Profile
                    </div>

                    <div className="text-[rgba(248,244,238,0.6)] text-sm">
                      Overseas Employment Promoters
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/923335213902"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center gap-2 rounded-xl py-4 text-sm text-white transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background:
                    'linear-gradient(135deg, #25D366, #128C7E)',
                  boxShadow:
                    '0 10px 30px rgba(37,211,102,0.25)',
                  fontFamily: 'Cinzel, serif',
                  letterSpacing: '0.08em',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>

                CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                className="rounded-3xl p-10 min-h-[520px] flex flex-col items-center justify-center text-center"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  backdropFilter: 'blur(18px)',
                }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                  style={{
                    background: 'rgba(37,211,102,0.15)',
                    border: '1px solid rgba(37,211,102,0.3)',
                  }}
                >
                  <CheckCircle size={40} className="text-green-400" />
                </div>

                <h3
                  className="text-white text-2xl mb-3"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  Redirecting to WhatsApp
                </h3>

                <p className="text-[rgba(248,244,238,0.6)] max-w-sm leading-relaxed">
                  Your inquiry has been prepared successfully. You’ll now be
                  connected with Hussain & Co. on WhatsApp.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl p-8 flex flex-col gap-5"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(18px)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.35)',
                }}
              >
                {/* Name */}
                <div>
                  <label className="block text-sm text-white mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-5 py-4 rounded-xl bg-[rgba(255,255,255,0.03)] border text-white placeholder:text-[rgba(248,244,238,0.35)] focus:outline-none transition-all ${
                      errors.name
                        ? 'border-red-400'
                        : 'border-[rgba(201,168,76,0.15)] focus:border-[rgba(201,168,76,0.45)]'
                    }`}
                  />

                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm text-white mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+92 3XX XXXXXXX"
                    className={`w-full px-5 py-4 rounded-xl bg-[rgba(255,255,255,0.03)] border text-white placeholder:text-[rgba(248,244,238,0.35)] focus:outline-none transition-all ${
                      errors.phone
                        ? 'border-red-400'
                        : 'border-[rgba(201,168,76,0.15)] focus:border-[rgba(201,168,76,0.45)]'
                    }`}
                  />

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Country */}
                <div>
                  <label className="block text-sm text-white mb-2">
                    Desired Country
                  </label>

                  <select
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 rounded-xl bg-[rgba(255,255,255,0.03)] border text-white focus:outline-none transition-all appearance-none ${
                      errors.country
                        ? 'border-red-400'
                        : 'border-[rgba(201,168,76,0.15)] focus:border-[rgba(201,168,76,0.45)]'
                    }`}
                  >
                    <option value="" className="bg-[#111]">
                      Select country
                    </option>

                    {COUNTRIES.map((country) => (
                      <option
                        key={country}
                        value={country}
                        className="bg-[#111]"
                      >
                        {country}
                      </option>
                    ))}
                  </select>

                  {errors.country && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.country}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-white mb-2">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your experience and the type of overseas opportunity you are looking for..."
                    className={`w-full px-5 py-4 rounded-xl bg-[rgba(255,255,255,0.03)] border text-white placeholder:text-[rgba(248,244,238,0.35)] focus:outline-none transition-all resize-none ${
                      errors.message
                        ? 'border-red-400'
                        : 'border-[rgba(201,168,76,0.15)] focus:border-[rgba(201,168,76,0.45)]'
                    }`}
                  />

                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-2 flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm text-black transition-all duration-300 hover:scale-[1.01]"
                  style={{
                    background:
                      'linear-gradient(135deg, #C9A84C, #E8C96A)',
                    fontFamily: 'Cinzel, serif',
                    letterSpacing: '0.08em',
                    boxShadow:
                      '0 10px 30px rgba(201,168,76,0.25)',
                  }}
                >
                  <Send size={16} />
                  SEND VIA WHATSAPP
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}