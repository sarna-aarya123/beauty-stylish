'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '#services',  label: 'Services'  },
  { href: '#about',     label: 'About'     },
  { href: '#instagram', label: 'Gallery'   },
  { href: '#scheduler', label: 'Schedule'  },
  { href: '#contact',   label: 'Contact'   },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a className="nav-logo" href="#hero">Beauty Stylish</a>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>

      <button
        className="hamburger"
        aria-label="Toggle menu"
        onClick={() => setOpen(o => !o)}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
