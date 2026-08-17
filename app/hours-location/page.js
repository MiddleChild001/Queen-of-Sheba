export default function HoursLocation() {
  return (
    <section className="container mx-auto px-6 py-12 text-gray-300">
      <h1 className="mb-6 text-3xl font-bold">VISIT US IN OKLAHOMA CITY</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl bg-card p-6">
          <h2 className="font-semibold text-white">Location & Contact</h2>
          <p className="mt-2">2308 N MacArthur Blvd, Oklahoma City, OK 73127</p>
          <p className="mt-2"><a href="tel:+14056068616">(405) 606-8616</a></p>
          <a href="https://maps.app.goo.gl/AChUnzeHXrfS8NXx9" target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-bold text-black transition hover:scale-[1.02]">
            Get Directions
          </a>
        </div>
        <div className="rounded-xl bg-card p-6">
          <h2 className="font-semibold text-white">Hours</h2>
          <p className="mt-2">Thursday &ndash; Saturday: 4:00 PM &ndash; 9:30 PM</p>
          <p>Sunday &ndash; Wednesday: Closed (confirm Tuesday with owner)</p>
        </div>
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-card shadow-[0_18px_30px_rgba(0,0,0,0.25)]">
        <iframe
          title="Queen of Sheba location"
          src="https://www.google.com/maps?q=2308%20N%20MacArthur%20Blvd%2C%20Oklahoma%20City%2C%20OK%2073127&output=embed"
          className="h-[380px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}
