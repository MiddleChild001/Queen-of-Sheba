export default function SpecialtiesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-primary">Specialties</p>
        <h1 className="font-montserrat text-3xl font-bold uppercase tracking-wide md:text-5xl">
          Ethiopian favorites, ritual, and celebration
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-card p-6 text-gray-300">
          <h2 className="font-semibold text-white">Traditional Ethiopian Coffee Ceremony</h2>
          <p className="mt-3 leading-relaxed">
            We roast green beans, brew them in a traditional jebena, and serve the ceremony with warmth and reverence.
            It is an experience of hospitality, conversation, and shared ritual that turns a simple cup of coffee into a memorable gathering.
          </p>
        </div>

        <div className="bg-card p-6 text-gray-300">
          <h2 className="font-semibold text-white">Catering & Messob Platters</h2>
          <p className="mt-3 leading-relaxed">
            From intimate family dinners to large gatherings, our platters are built for communal dining. Rich with meats,
            vegetables, and traditional sides, each arrangement is designed to feed a table and celebrate together.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="overflow-hidden bg-card">
          <img src="/images/cew_cleanup.png" alt="Kitfo" className="h-60 w-full object-cover" />
          <div className="p-5">
            <h3 className="font-semibold text-white">Kitfo</h3>
            <p className="mt-2 text-sm text-gray-300">Fresh minced beef layered with butter and aromatic spice.</p>
          </div>
        </div>

        <div className="overflow-hidden bg-card">
          <img src="/images/ags_cleanup.png" alt="Messob" className="h-60 w-full object-cover" />
          <div className="p-5">
            <h3 className="font-semibold text-white">Messob</h3>
            <p className="mt-2 text-sm text-gray-300">A generous platter of meats, stews, and vegetarian accompaniments.</p>
          </div>
        </div>

        <div className="overflow-hidden bg-card">
          <img src="/images/asedr_cleanup.png" alt="Vegetarian dishes" className="h-60 w-full object-cover" />
          <div className="p-5">
            <h3 className="font-semibold text-white">Vegetarian Combination</h3>
            <p className="mt-2 text-sm text-gray-300">Seasonal vegetable dishes prepared with house-made spice blends.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
