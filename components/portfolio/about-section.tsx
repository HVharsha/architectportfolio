"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

const philosophyKeywords = [
  { word: "Sustainable", delay: 0.1 },
  { word: "Human-Centric", delay: 0.2 },
  { word: "Innovative", delay: 0.3 },
  { word: "Contextual", delay: 0.4 },
  { word: "Efficient", delay: 0.5 },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Floating frame */}
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Decorative frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute -inset-4 border border-primary/20"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -inset-8 border border-primary/10"
              />
              
              {/* Image container */}
<div className="relative h-full overflow-hidden">
  <Image
    src="/projects/pavan1.png"
    alt="Pavan S M - Architect"
    fill
    priority
    className="object-cover transition-transform duration-700 hover:scale-105"
  />

  {/* Name overlay */}
  <div className="absolute bottom-6 left-6 right-6">
    <p className="text-primary text-sm tracking-widest uppercase mb-2">
      Principal Architect
    </p>
    <h3
      className="text-2xl font-display font-bold text-white"
      style={{ fontFamily: "var(--font-display)" }}
    >
      Pavan S M
    </h3>
  </div>
</div>

            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Section label */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-primary" />
              <span className="text-primary text-sm tracking-widest uppercase">About</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Crafting Spaces That{" "}
              <span className="text-primary">Inspire</span>
            </h2>

            {/* Story */}
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I am an Architect and MSc graduate in Construction Project Management with experience in architectural design, interior design, house planning, and BIM coordination. My background allows me to approach projects holistically, integrating design intent with technical accuracy and efficient project delivery.
              </p>
              <p>
                My work is particularly focused on residential architecture and interior design, where I emphasize functional planning, spatial clarity, material sensitivity, and natural light. I aim to create thoughtful, timeless spaces that respond to user needs while remaining practical, buildable, and sustainable.
              </p>
              <p>
                With hands-on experience in BIM and construction coordination, I work closely with multidisciplinary teams to streamline workflows and enhance project efficiency. Driven by continuous learning and evolving digital tools, I seek to contribute to innovative, well-managed, and high-quality built environments
              </p>
            </div>

            {/* Design Philosophy */}
            <div className="pt-8">
              <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-6">Design Philosophy</h4>
              <div className="flex flex-wrap gap-3">
                {philosophyKeywords.map((item) => (
                  <motion.div
                    key={item.word}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: item.delay + 0.5 }}
                    whileHover={{ scale: 1.05, backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
                    className="px-4 py-2 border border-border bg-card text-foreground text-sm tracking-wider cursor-default transition-colors"
                  >
                    {item.word}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {[
                { number: "4+", label: "Years Experience" },
                { number: "15+", label: "Projects Completed" },
                { number: "9+", label: "Software Proficiency" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-3xl font-display font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                    {stat.number}
                  </p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
