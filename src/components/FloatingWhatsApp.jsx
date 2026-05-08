import { useState } from 'react'
import { X } from 'lucide-react'

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const whatsappUrl =
    'https://wa.me/923335213902?text=Hello%20Hussain%20%26%20Co.%2C%20I%20would%20like%20to%20know%20more%20about%20your%20overseas%20employment%20services.'

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Chat Card */}
      {open && !dismissed && (
        <div
          className="max-w-[270px] rounded-2xl p-5 animate-fade-in-up"
          style={{
            background: 'rgba(8,12,16,0.92)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(201,168,76,0.18)',
            boxShadow: '0 15px 45px rgba(0,0,0,0.45)',
          }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    'linear-gradient(135deg, #25D366, #128C7E)',
                  boxShadow:
                    '0 0 20px rgba(37,211,102,0.35)',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="white"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </div>

              <div>
                <div
                  className="text-white text-sm leading-tight"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  Hussain & Co.
                </div>

                <div className="text-green-400 text-[11px] tracking-wide">
                  ● Online Now
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setDismissed(true)
                setOpen(false)
              }}
              className="text-[rgba(248,244,238,0.35)] hover:text-white transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Message */}
          <p
            className="text-[rgba(248,244,238,0.65)] text-sm leading-relaxed mb-5"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1rem',
            }}
          >
            Looking for trusted overseas employment opportunities? Connect with
            our team for professional Gulf recruitment guidance.
          </p>

          {/* CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-3 rounded-xl text-sm text-white transition-all duration-300 hover:scale-[1.02]"
            style={{
              background:
                'linear-gradient(135deg, #25D366, #128C7E)',
              fontFamily: 'Cinzel, serif',
              letterSpacing: '0.08em',
              boxShadow:
                '0 10px 30px rgba(37,211,102,0.25)',
            }}
          >
            START CHAT
          </a>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => {
          setOpen(!open)
          setDismissed(false)
        }}
        className="relative w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
        style={{
          background:
            'linear-gradient(135deg, #25D366, #128C7E)',
          boxShadow:
            '0 10px 35px rgba(37,211,102,0.45)',
        }}
        aria-label="Chat on WhatsApp"
      >
        {open ? (
          <X size={24} />
        ) : (
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="white"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
          </svg>
        )}

        {/* Animated Pulse */}
        {!open && (
          <>
            <span
              className="absolute inset-0 rounded-full animate-ping"
              style={{
                background: 'rgba(37,211,102,0.25)',
              }}
            />
            <span
              className="absolute inset-[-6px] rounded-full"
              style={{
                border: '1px solid rgba(37,211,102,0.25)',
              }}
            />
          </>
        )}
      </button>
    </div>
  )
}