import { MapPin, Clock, Phone } from 'lucide-react'

export default function Location() {
  return (
    <section id="location" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563eb' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-green-200/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="inline-block bg-blue-100 text-blue-600 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          Find Us
        </span>

        <h2 className="font-poppins text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Our Location
        </h2>

        <p className="text-gray-500 text-base mb-12 max-w-lg mx-auto">
          Visit our office in Rawalpindi. We're conveniently located and ready to help you start your overseas journey.
        </p>

        {/* Info Cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <MapPin size={22} />
            </div>
            <div className="font-poppins font-semibold text-gray-900 mb-1">Address</div>
            <div className="text-gray-500 text-sm leading-relaxed">
              Near Arshi Masjid,<br />Rawalpindi, Pakistan
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4">
              <Clock size={22} />
            </div>
            <div className="font-poppins font-semibold text-gray-900 mb-1">Office Hours</div>
            <div className="text-gray-500 text-sm leading-relaxed">
              Mon – Sat<br />9:00 AM – 6:00 PM
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-indigo-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
              <Phone size={22} />
            </div>
            <div className="font-poppins font-semibold text-gray-900 mb-1">Phone</div>
            <div className="text-gray-500 text-sm leading-relaxed">
              <a href="tel:+923215570345" className="hover:text-blue-600 transition-colors">
                +92 321 5570345
              </a>
            </div>
          </div>
        </div>

        {/* Landmark highlight */}
        <div className="inline-flex items-center gap-2 bg-white border border-blue-200 rounded-full px-5 py-2.5 text-sm text-gray-700 shadow-sm">
          <MapPin size={14} className="text-red-500 flex-shrink-0" />
          <span>Landmark: <strong>Arshi Masjid, Rawalpindi</strong></span>
        </div>
      </div>
    </section>
  )
}
