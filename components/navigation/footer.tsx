"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "About", href: "/portfolio" },
      { label: "Projects", href: "/projects" },
      { label: "Skills", href: "/skills" },
      { label: "Experience", href: "/experience" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Residential Design", href: "/projects" },
      { label: "Commercial Projects", href: "/projects" },
      { label: "Urban Planning", href: "/projects" },
      { label: "Interior Design", href: "/projects" },
      { label: "Consultation", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Behance", href: "#" },
      { label: "Pinterest", href: "#" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative bg-card border-t border-border">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-primary/50 flex items-center justify-center">
                  <span className="text-primary font-display text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>M</span>
                </div>
                <div>
                  <span className="text-foreground text-lg font-display font-bold block" style={{ fontFamily: 'var(--font-display)' }}>Marcus Chen</span>
                  <span className="text-muted-foreground text-xs tracking-widest uppercase">Architecture Studio</span>
                </div>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-8">
              Creating spaces that inspire, connect, and endure. Award-winning architecture that speaks to both heart and mind.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Los Angeles</span>
              <span className="w-1 h-1 bg-primary rounded-full" />
              <span>London</span>
              <span className="w-1 h-1 bg-primary rounded-full" />
              <span>Taipei</span>
            </div>
          </div>

          {/* Links columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm tracking-widest uppercase text-foreground mb-6">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Marcus Chen Architecture. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Large decorative text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.03 }}
          transition={{ duration: 1 }}
          className="text-[20vw] font-display font-bold text-foreground leading-none whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ARCHITECTURE
        </motion.p>
      </div>
    </footer>
  )
}
