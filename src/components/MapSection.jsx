import { Navigation } from 'lucide-react'

export default function MapSection() {
  return (
    <section id="map" className="py-16 bg-gray-50 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 font-semibold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Navigation size={12} />
            Find Our Office
          </span>
          <h2 className="font-poppins text-2xl sm:text-3xl font-bold text-gray-900">
            We're on the Map
          </h2>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
          {/* Map Embed */}
          <iframe
            title="Best HR Consultancy Pakistan Location"
            width="100%"
            height="420"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.06732745767144%2C33.63227492397808%2C73.07532745767144%2C33.64027492397808&layer=mapnik&marker=33.63627492397808%2C73.07132745767144"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Overlay badge */}
          <div className="absolute bottom-4 left-4">
            <div className="bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 border border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                <Navigation size={16} className="text-red-500" />
              </div>
              <div>
                <div className="font-poppins font-semibold text-gray-900 text-sm">Best HR Consultancy Pakistan</div>
                <div className="text-gray-500 text-xs">Near Arshi Masjid, Rawalpindi</div>
              </div>
            </div>
          </div>
        </div>

        {/* Directions link */}
        <div className="text-center mt-5">
          <a
            href="https://www.openstreetmap.org/?mlat=33.63627492397808&mlon=73.07132745767144#map=17/33.63627492397808/73.07132745767144"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
          >
            <Navigation size={14} />
            Open in Maps for Directions
          </a>
        </div>
      </div>
    </section>
  )
}
