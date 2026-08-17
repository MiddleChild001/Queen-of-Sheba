export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-primary">Our Story</p>
        <h1 className="font-montserrat text-3xl font-bold uppercase tracking-wide md:text-5xl">
          Culture, hospitality, and flavor in every plate
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 text-gray-300">
          <div className="bg-card p-6">
            <h2 className="font-semibold text-white">The Journey to OKC</h2>
            <p className="mt-3 leading-relaxed">
              Queen of Sheba brings the warmth, generosity, and ritual of Ethiopian dining to Oklahoma City.
              From family recipes to the rhythm of the shared table, every detail is designed to feel welcoming,
              vibrant, and memorable.
            </p>
          </div>

          <div className="bg-card p-6">
            <h2 className="font-semibold text-white">The Art of Injera & Teff</h2>
            <p className="mt-3 leading-relaxed">
              Teff, a tiny ancient grain, is the heart of injera — a naturally fermented sourdough flatbread with a
              slightly tangy flavor and soft, airy texture. It’s more than bread; it’s the foundation of community dining.
            </p>
          </div>

          <div className="bg-card p-6">
            <h2 className="font-semibold text-white">Atmosphere & Hospitality</h2>
            <p className="mt-3 leading-relaxed">
              We create a space where guests feel invited to linger, share, taste, and connect. Traditional coffee,
              rich stews, and attentive service turn a meal into a celebration of Ethiopian hospitality.
            </p>
          </div>
        </div>

        <div className="bg-card p-6">
          <div className="mb-4 h-64 overflow-hidden bg-black">
            <img src="/images/ags_cleanup.png" alt="Ethiopian dish" className="h-full w-full object-cover" />
          </div>
          <p className="text-sm uppercase tracking-[0.25em] text-primary">What to expect</p>
          <ul className="mt-4 space-y-3 text-gray-300">
            <li>• Communal sharing platters and warm Ethiopian hospitality</li>
            <li>• Freshly made injera, stews, and house sauces</li>
            <li>• Traditional flavor profiles with a welcoming OKC vibe</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
