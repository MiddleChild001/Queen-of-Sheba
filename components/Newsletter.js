"use client"

import { useState } from 'react'

export default function Newsletter() {
  const [status, setStatus] = useState('idle')

  function handleSubmit(event) {
    event.preventDefault()
    if (status === 'loading') return

    setStatus('loading')
    window.setTimeout(() => setStatus('success'), 900)
  }

  return (
    <section className="border-t border-white/10 bg-[#171717] py-12" aria-labelledby="newsletter-heading">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Stay connected</p>
          <h2 id="newsletter-heading" className="mt-2 font-montserrat text-2xl font-extrabold uppercase tracking-wide">Newsletter</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">Subscribe for occasional updates about specials, events, and the flavors of Queen of Sheba.</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md" aria-label="Newsletter signup">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#121212] px-5 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary" />
            <button type="submit" disabled={status === 'loading'} className="inline-flex min-w-28 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-80">
              {status === 'loading' ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" aria-label="Registering email" /> : 'Subscribe'}
            </button>
          </div>
          {status === 'success' && <p className="mt-3 text-sm text-primary" role="status">Your email has been registered.</p>}
        </form>
      </div>
    </section>
  )
}
