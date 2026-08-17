"use client"

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Newsletter from '../components/Newsletter'

const galleryImages = [
  'img11.jpg',
  'img2.jpg',
  'img9.jpg',
  'img4.jpg',
  'img1.jpg',
  'img6.jpg',
  'img7.jpg',
  'img8.jpg',
  'img10.jpg',
  'img3.jpg',
  'samosa-trio.png',
  'samosa-pair.png',
  'samosa-plate.png',
  'kitfo-gomen-platter.png',
  'gomen-vegetable-platter.png',
  'injera-bite.png',
  'injera-flatbread.png',
  'beet-salad.png',
  'caramel-cheesecake.png',
  'chocolate-cake.png',
]

const heroImages = [
  { src: '/images/img11.jpg', alt: 'Queen of Sheba shared Ethiopian platter' },
  { src: '/images/img2.jpg', alt: 'Ethiopian tibbs platter with injera' },
  { src: '/images/img9.jpg', alt: 'Ethiopian chicken stew' },
  { src: '/images/img4.jpg', alt: 'Ethiopian vegetarian combination platter' },
  { src: '/images/img8.jpg', alt: 'Ethiopian meat tibbs with injera' },
]

const faqs = [
  ['Do I need a reservation?', 'Walk-ins are welcome, and reservations are especially helpful for larger groups or weekend dining. Please contact us ahead of time so we can prepare a warm welcome for your table.'],
  ['Is Ethiopian food very spicy?', 'Ethiopian food is rich in aromatic spices, but heat varies by dish. Our team is happy to guide you toward mild options or help you choose dishes with more of a kick.'],
  ['Do you have vegetarian or vegan options?', 'Yes. Ethiopian cuisine has many naturally plant-forward dishes, including lentils, split peas, greens, and vegetable stews served with injera. Ask us about vegan-friendly selections when you visit.'],
  ['What is injera?', 'Injera is a soft, tangy Ethiopian flatbread made from teff. It is served beneath the dishes and used to scoop and share each delicious bite.'],
  ['Is Ethiopian food meant to be shared?', 'Absolutely. Many dishes are presented together on a large platter of injera, making the meal a communal and memorable experience. Individual dishes are also available.'],
  ['Can you accommodate food allergies?', 'Please tell our team about any allergies or dietary needs before ordering. We will do our best to help you choose suitable dishes, though our kitchen handles common allergens.'],
]

const reviews = [
  {
    name: 'Aditya Sharma',
    rating: 5,
    time: '3 weeks ago',
    quote: 'First time trying Ethiopian food and I really enjoyed everything. The red paste lentils and spicy beef were my favorites; everything was cooked really well, and service was great.',
  },
  {
    name: 'Travis Truong',
    rating: 4,
    time: '8 months ago',
    quote: 'The food was delicious, especially the injera with the meats and vegetarian sides. It is nice to have an Ethiopian restaurant in OKC.',
  },
  {
    name: 'Emir & Jodie Ruiz Esparza',
    rating: 5,
    time: '8 months ago',
    quote: 'The service was exceptional and our server took the time to talk with us, explain the dishes, and make sure we had everything we needed. The food was delicious, beautifully prepared, high quality, and surprisingly reasonable. We left already planning our next visit.',
  },
  {
    name: 'Katherine M',
    rating: 5,
    time: '11 months ago',
    quote: 'The restaurant has a warm and inviting atmosphere that makes you feel right at home. The owner and staff were incredibly kind and patient, and the platter was absolutely fantastic—bursting with flavor, with milder options available too.',
  },
  {
    name: 'Mylene Berardino',
    rating: 5,
    time: '3 years ago',
    quote: 'We so enjoyed this place. The atmosphere was elegant but traditional, the combination plates offered a wonderful variety, and the food came out quick and delicious. I will 100% be coming back.',
  },
]

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [showAllGalleryImages, setShowAllGalleryImages] = useState(false)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [heroSlide, setHeroSlide] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroImages.length)
    }, 7000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % galleryImages.length)
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + galleryImages.length) % galleryImages.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  const openSlide = (index) => setActiveIndex(index)
  const closeSlide = () => setActiveIndex(null)
  const nextSlide = () => setActiveIndex((current) => (current + 1) % galleryImages.length)
  const prevSlide = () => setActiveIndex((current) => (current - 1 + galleryImages.length) % galleryImages.length)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative h-[64vh] md:h-[76vh] bg-[#111111]">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            {heroImages.map((image, index) => (
              <div
                key={image.src}
                className={`hero-slide absolute inset-0 bg-cover bg-center ${heroSlide === index ? 'hero-slide-active' : ''}`}
                style={{ backgroundImage: `url('${image.src}')` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 py-10 md:px-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              Authentic Ethiopian Cuisine
            </p>
            <h1 className="font-montserrat text-4xl font-extrabold uppercase tracking-[0.12em] md:text-6xl">
              Welcome to Queen of Sheba
            </h1>
            <p className="mt-4 max-w-2xl text-base text-gray-300 md:text-lg">
              Oklahoma City&apos;s authentic Ethiopian culinary experience — communal dining,
              teff injera, and house-made spices.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02]">
                Explore Menu
              </Link>
            </div>
          </div>
          <div className="absolute bottom-7 left-6 z-10 flex gap-2 md:left-10" aria-label="Food slideshow">
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setHeroSlide(index)}
                className={`h-1 rounded-full transition-all duration-500 ${heroSlide === index ? 'w-9 bg-primary' : 'w-4 bg-white/45 hover:bg-white/75'}`}
                aria-label={`Show ${image.alt}`}
                aria-current={heroSlide === index ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-montserrat text-2xl font-bold uppercase tracking-wide">Featured Specialties</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="overflow-hidden bg-card shadow-[0_18px_30px_rgba(0,0,0,0.35)]">
            <img src="/images/img11.jpg" alt="Messob" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">Queen Of Sheba Messob</h3>
              <p className="mt-2 text-sm text-gray-300">
                A dazzling array of meats and vegetarian dishes arranged on a communal tray.
              </p>
            </div>
          </article>

          <article className="overflow-hidden bg-card shadow-[0_18px_30px_rgba(0,0,0,0.35)]">
            <img src="/images/img4.jpg" alt="Vegetarian Combination" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">Vegetarian Combination</h3>
              <p className="mt-2 text-sm text-gray-300">
                Combination of vegetarian stews and sides for a vibrant, shareable table.
              </p>
            </div>
          </article>

          <article className="overflow-hidden bg-card shadow-[0_18px_30px_rgba(0,0,0,0.35)]">
            <img src="/images/kitfo-gomen-platter.png" alt="Kitfo" className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold">Kitfo</h3>
              <p className="mt-2 text-sm text-gray-300">
                Freshly minced beef seasoned with mitmita and butter for a rich, savory bite.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[0.8fr_1.2fr] md:px-6 md:py-16 lg:px-8">
        <div className="md:sticky md:top-8 md:self-start">
          <img src="/images/logo.png" alt="Queen of Sheba" className="h-20 w-auto object-contain object-left" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-primary">Helpful details</p>
          <h2 className="mt-3 font-montserrat text-3xl font-extrabold uppercase tracking-wide md:text-4xl">Frequently asked questions</h2>
          <p className="mt-4 max-w-md leading-relaxed text-gray-300">
            Everything you need to know before joining us for an Ethiopian dining experience.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center text-sm font-semibold text-primary transition hover:text-white">
            Still have a question? Contact us&nbsp;&rarr;
          </Link>
        </div>

        <div className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <details key={question} className="group rounded-xl border border-white/10 bg-card transition hover:border-primary/60 open:border-primary/60" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold marker:hidden">
                {question}
                <span className="text-2xl font-light leading-none text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-gray-300">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-card/40 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Guest experiences</p>
            <h2 className="mt-3 font-montserrat text-3xl font-extrabold uppercase tracking-wide md:text-4xl">What our customers say</h2>
            <p className="mt-3 text-gray-300">Kind words from guests who have shared a table with us.</p>
          </div>

          <div className="grid gap-5 lg:h-[390px] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-5 md:grid-cols-2 lg:h-full lg:grid-cols-1 lg:grid-rows-2">
              {reviews.slice(0, 2).map((review) => (
                <article key={review.name} className="flex flex-col rounded-2xl border border-white/10 bg-[#171717] p-5 shadow-[0_14px_30px_rgba(0,0,0,0.2)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-white">{review.name}</h3>
                      <p className="mt-1 text-xs text-gray-400">Google review · {review.time}</p>
                    </div>
                    <span className="shrink-0 text-sm tracking-[0.12em] text-primary" aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-6 text-gray-300">“{review.quote}”</blockquote>
                </article>
              ))}
            </div>

            <div className="min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_18px_36px_rgba(0,0,0,0.3)] lg:min-h-0 lg:h-full">
              <img src="/images/img2.jpg" alt="Queen of Sheba Ethiopian platter" className="h-full w-full object-cover" />
            </div>
          </div>

          {showAllReviews && (
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {reviews.slice(2).map((review) => (
                <article key={review.name} className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.2)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-white">{review.name}</h3>
                      <p className="mt-1 text-xs text-gray-400">Google review · {review.time}</p>
                    </div>
                    <span className="shrink-0 text-sm tracking-[0.12em] text-primary" aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-300">“{review.quote}”</blockquote>
                </article>
              ))}
            </div>
          )}

          <div className="flex justify-center pt-8">
            <button
              type="button"
              onClick={() => setShowAllReviews((current) => !current)}
              className="rounded-full border border-primary px-5 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-black"
            >
              {showAllReviews ? 'Show less' : 'View more reviews'}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-0 pb-12">
        <div className="mb-6 px-4 md:px-6 lg:px-8">
          <h2 className="font-montserrat text-2xl font-bold uppercase tracking-wide">Gallery</h2>
          <p className="mt-2 text-sm text-gray-300">A glimpse of the flavors, traditions, and shared tables at Queen of Sheba.</p>
        </div>

        <div className="grid auto-rows-[120px] grid-cols-2 gap-2 bg-pagebg px-2 md:grid-cols-4 lg:grid-cols-5">
          {(showAllGalleryImages ? galleryImages : galleryImages.slice(0, 10)).map((image, index) => {
            const classes = [
              'col-span-1 row-span-1',
              'col-span-1 row-span-2',
              'col-span-1 row-span-1',
              'col-span-2 row-span-2',
              'col-span-1 row-span-1',
              'col-span-1 row-span-2',
              'col-span-1 row-span-1',
              'col-span-2 row-span-2',
              'col-span-1 row-span-1',
              'col-span-1 row-span-1',
              'col-span-1 row-span-2',
              'col-span-1 row-span-1',
            ][index % 12]
            const rotation = ['rotate-0', '-rotate-1', 'rotate-1', 'rotate-0', 'rotate-0'][index % 5]

            return (
              <button
                key={image}
                type="button"
                onClick={() => openSlide(index)}
                className={`group relative block overflow-hidden bg-black shadow-[0_10px_20px_rgba(0,0,0,0.3)] transition duration-300 hover:z-10 hover:scale-[1.02] ${classes} ${rotation}`}
                aria-label={`View gallery image ${index + 1}`}
              >
                <img
                  src={`/images/${image}`}
                  alt={`Queen of Sheba gallery image ${index + 1}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
              </button>
            )
          })}
        </div>
        <div className="flex justify-center px-4 pt-8 md:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setShowAllGalleryImages((current) => !current)}
            className="rounded-full border border-primary px-5 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-black"
          >
            {showAllGalleryImages ? 'Show less' : 'View all photos'}
          </button>
        </div>
      </section>

      <Newsletter />

      {activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button type="button" aria-label="Close gallery" onClick={closeSlide} className="absolute inset-0" />
          <div className="relative z-10 w-full max-w-5xl overflow-hidden bg-[#111111] shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
            <button onClick={closeSlide} className="absolute right-4 top-4 z-20 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
              Close
            </button>
            <div className="relative">
              <img
                src={`/images/${galleryImages[activeIndex]}`}
                alt="Gallery slide"
                className="max-h-[80vh] w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between bg-[#171717] px-4 py-3">
              <button onClick={prevSlide} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white">
                Prev
              </button>
              <p className="text-sm text-gray-300">
                {activeIndex + 1} / {galleryImages.length}
              </p>
              <button onClick={nextSlide} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white">
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
