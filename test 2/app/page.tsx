import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, Clock, CircleCheck, Sparkles, ChevronRight, Bike, Store, ShieldCheck } from 'lucide-react'

const RESTAURANTS = [
  {
    name: 'Ember Table',
    cuisine: 'Grill · Bowls',
    rating: 4.9,
    time: '22-30 min',
    image: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=800&q=80',
    badge: 'Top rated',
  },
  {
    name: 'Nori & Flame',
    cuisine: 'Sushi · Asian',
    rating: 4.8,
    time: '28-38 min',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
    badge: 'New',
  },
  {
    name: 'Golden Crust',
    cuisine: 'Pizza · Italian',
    rating: 4.7,
    time: '18-25 min',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    badge: 'Fast',
  },
]

const FEATURES = [
  { icon: Bike,       title: 'Customer app',     desc: 'Search, cart, checkout, live tracking, favorites and reviews.' },
  { icon: Store,      title: 'Restaurant ops',   desc: 'Menu CRUD, image upload, order acceptance and analytics.' },
  { icon: ShieldCheck,title: 'Admin control',    desc: 'Approvals, commissions, fraud flags and account management.' },
]

export default function Home() {
  return (
    <div className="page-enter">
      {/* ── Hero ── */}
      <section className="relative mx-auto grid max-w-7xl gap-12 overflow-hidden px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div className="premium-grid pointer-events-none absolute inset-0 -z-10 rounded-none" />

        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-savora-orange/25 bg-savora-orange/8 px-3.5 py-1.5 text-sm text-savora-amber">
            <Sparkles size={13} />
            Premium delivery · Restaurants vérifiés · Live tracking
          </div>
          <h1 className="font-display max-w-xl text-5xl font-bold leading-[1.07] md:text-6xl lg:text-7xl">
            Savora
            <br />
            <span className="text-white/30">Livraison</span>
            <br />
            <span className="text-savora-orange">Premium</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/55">
            Une plateforme complète pour les clients, restaurants et admins. Paiement multi-canal, suivi en temps réel, marketplace vérifié.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/customer" className="btn-primary flex items-center gap-2 text-sm">
              Commander maintenant <ArrowRight size={16} />
            </Link>
            <Link href="/restaurant" className="flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold transition hover:border-white/20 hover:bg-white/5">
              Dashboard restaurant <ChevronRight size={16} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {['JWT + OTP auth', 'Cloudinary uploads', 'Commission ledger', 'D17 · SobFlous · Cash'].map(t => (
              <span key={t} className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs text-white/50">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Preview cards */}
        <div className="hidden lg:block">
          <div className="glass rounded-2xl p-5">
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/50 px-4 py-3">
              <svg className="text-savora-orange" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span className="text-sm text-white/40">Chercher shawarma, sushi, burgers...</span>
            </div>
            <div className="grid gap-3">
              {RESTAURANTS.map(r => (
                <Link href="/customer" key={r.name} className="flex gap-4 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03] transition hover:border-white/15 hover:bg-white/[0.05]">
                  <div className="h-20 w-28 shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${r.image})` }} />
                  <div className="flex flex-col justify-center py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold">{r.name}</h3>
                      <span className="rounded bg-savora-orange/15 px-1.5 py-0.5 text-[10px] font-bold text-savora-orange">{r.badge}</span>
                    </div>
                    <p className="text-xs text-white/45">{r.cuisine}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-white/50">
                      <span className="flex items-center gap-1"><Star size={11} fill="currentColor" className="text-savora-amber" /> {r.rating}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {r.time}</span>
                      <span className="flex items-center gap-1 text-emerald-400"><CircleCheck size={11} /> Vérifié</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01]">
        <div className="mx-auto grid max-w-7xl gap-px px-4 py-12 md:grid-cols-3">
          {FEATURES.map(f => (
            <div key={f.title} className="rounded-xl p-6">
              <f.icon size={22} className="mb-4 text-savora-orange" />
              <h2 className="font-display text-lg font-bold">{f.title}</h2>
              <p className="mt-2 text-sm leading-7 text-white/50">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { n: '3+', label: 'Modes de paiement', sub: 'D17, SobFlous, Carte, Cash' },
            { n: '∞', label: 'Restaurants',        sub: 'Vérifiés et approuvés' },
            { n: '<30', label: 'Minutes de livraison', sub: 'Tracking GPS en temps réel' },
          ].map(s => (
            <div key={s.label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-6">
              <p className="font-display text-4xl font-bold text-savora-orange">{s.n}</p>
              <p className="mt-2 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-white/40">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
