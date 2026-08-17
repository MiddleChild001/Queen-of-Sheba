"use client"
import { useState, useMemo } from 'react'
import MENU from '../../lib/menu'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = ['all','salads','chicken-lamb','specialties','beef','vegetarian','seafood','appetizers','desserts']

const MENU_IMAGES = {
  'Queen Of Sheba Salad': '/images/asf_cleanup.png',
  'Ethiopian Potato Salad': '/images/gomen-vegetable-platter.png',
  'Key Seer Salad': '/images/beet-salad.png',
  'Tomato Salad': '/images/asf_cleanup.png',
  'Yebeg Kay Watt (Lamb)': '/images/agdd_cleanup.png',
  'Yedero Watt (Chicken)': '/images/csg_cleanup.png',
  'Yebeg Fitfit (Lamb)': '/images/injera-bite.png',
  'Yebeg Sega Tibbs (Lamb)': '/images/asf_cleanup.png',
  'Queen Of Sheba Tibbs': '/images/fjfdkj_cleanup.png',
  'Kitfo': '/images/kitfo-gomen-platter.png',
  'Queen Of Sheba Messob': '/images/ags_cleanup.png',
  'Segana Atkilt': '/images/agdd_cleanup.png',
  'Bozena Shurro': '/images/csg_cleanup.png',
  'Kay Watt': '/images/agdd_cleanup.png',
  'Meat Combination': '/images/ags_cleanup.png',
  'Zilzil Tibbs': '/images/asf_cleanup.png',
  'Alitcha Watt': '/images/fjfdkj_cleanup.png',
  'Special Tibbs': '/images/asf_cleanup.png',
  'Vegetarian Combination': '/images/csg_cleanup.png',
  'Gomen Watt': '/images/gomen-vegetable-platter.png',
  'Kik Alitcha': '/images/csg_cleanup.png',
  'Shurro Watt': '/images/csg_cleanup.png',
  'Atkilt Watt': '/images/gomen-vegetable-platter.png',
  'Yemsir Watt': '/images/ags_cleanup.png',
  'Assa Tibbs': '/images/ags_cleanup.png',
  'Vegetarian Sambusa': '/images/samosa-pair.png',
  'Sambusa': '/images/samosa-trio.png',
  'Qutenga': '/images/injera-flatbread.png',
  'Chocolate Cake': '/images/chocolate-cake.png',
  'Cheese Cake': '/images/caramel-cheesecake.png',
}

export default function MenuPage(){
  const [filter, setFilter] = useState('all')

  const items = useMemo(()=>{
    return MENU.filter(i=> filter==='all' ? true : i.category===filter)
  },[filter])

  return (
    <section className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">OUR ETHIOPIAN MENU</h1>

      <div className="mb-6 relative">
        <div className="flex flex-wrap gap-3" role="tablist">
          {CATEGORIES.map(cat=> (
            <button
              key={cat}
              onClick={()=> setFilter(cat)}
              className={`pill ${filter===cat ? 'text-primary' : 'text-gray-300'}`}
              aria-pressed={filter===cat}
            >
              <span className="capitalize">{cat.replace('-', ' ')}</span>
              {filter===cat && (
                <motion.span layoutId="pill-underline" className="absolute -bottom-2 left-0 right-0 w-full h-[6px] rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {items.map(it=> (
            <motion.article key={it.title} layout initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-6 }} transition={{ layout:{ duration:0.45 }, default:{ duration:0.25 } }} className="bg-card p-4 rounded-xl">
              <div className="flex items-start gap-3">
                {MENU_IMAGES[it.title] && (
                  <img
                    src={MENU_IMAGES[it.title]}
                    alt={it.title}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="flex min-w-0 flex-1 justify-between gap-3">
                  <div>
                  <h3 className="font-semibold">{it.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">{it.desc}</p>
                  </div>
                  <div className="shrink-0 text-primary font-bold">${it.price}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
