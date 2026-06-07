'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  Search, ShoppingCart, Store, ShieldCheck,
  LogIn, Heart, Bell, UserRound, Menu, X, MapPin,
} from 'lucide-react'

const links = [
  { href: '/',           label: 'Explore',     icon: Search      },
  { href: '/customer',   label: 'Customer',    icon: ShoppingCart },
  { href: '/restaurant', label: 'Restaurant',  icon: Store        },
  { href: '/admin',      label: 'Admin',       icon: ShieldCheck  },
  { href: '/login',      label: 'Login',       icon: LogIn        },
]

export function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080808]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 select-none">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-savora-orange/20 bg-savora-orange/5 shadow-glow">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <path d="M8 8 C8 8 12 4 16 4 C20 4 24 8 24 8 L26 16 C26 16 22 14 16 14 C10 14 6 16 6 16 Z" fill="#FF6B1A"/>
              <path d="M6 18 C6 18 10 16 16 16 C22 16 26 18 26 18 L24 26 C24 26 20 28 16 28 C12 28 8 26 8 26 Z" fill="#FF6B1A" opacity="0.6"/>
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-wide">Savora</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => {
            const active = path === href
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all ${
                  active
                    ? 'bg-savora-orange/10 text-savora-orange'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            )
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button className="hidden md:grid h-9 w-9 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/60 hover:text-white transition-colors">
            <Heart size={16} />
          </button>
          <button className="hidden md:grid h-9 w-9 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/60 hover:text-white transition-colors">
            <Bell size={16} />
          </button>
          <Link href="/login" className="grid h-9 w-9 place-items-center rounded-lg bg-savora-orange text-black hover:bg-orange-400 transition-colors">
            <UserRound size={16} />
          </Link>
          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.07] md:hidden"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/[0.07] bg-[#080808]/95 px-4 py-3 md:hidden">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm mb-1 transition-all ${
                path === href
                  ? 'bg-savora-orange/10 text-savora-orange'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
