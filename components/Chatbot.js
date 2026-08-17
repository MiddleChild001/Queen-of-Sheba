"use client"

import { useEffect, useState } from 'react'

const SCRIPT_ID = 'zapier-interfaces-chatbot-script'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return

    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.async = true
    script.type = 'module'
    script.src = 'https://interfaces.zapier.com/assets/web-components/zapier-interfaces/zapier-interfaces.esm.js'
    document.head.appendChild(script)
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen && (
        <section className="absolute bottom-16 right-0 h-[480px] w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.5)]" aria-label="Queen of Sheba Assistant">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-white shadow-lg transition hover:bg-black"
            aria-label="Close chat"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <zapier-interfaces-chatbot-embed
            is-popup="false"
            chatbot-id="cmsux9v3n004w10sp5ty4hap0"
            height="480px"
            width="340px"
            style={{ display: 'block', height: '100%', maxWidth: '100%', width: '100%' }}
          />
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-black shadow-[0_12px_28px_rgba(252,209,22,0.35)] transition hover:scale-105 hover:bg-[#ffe16b] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-pagebg"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 8.8 8.8 0 0 1-3.8-.9L3 20l1.4-4.1A8 8 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" strokeLinecap="round" strokeWidth="3" />
        </svg>
      </button>
    </div>
  )
}
