"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import dynamic from "next/dynamic"

const ArchitecturalScene = dynamic(
  () => import("../three/architectural-scene"),
  { ssr: false }
)


export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  useEffect(() => {
    setIsLoaded(true)

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <motion.section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ opacity, scale }}
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <ArchitecturalScene />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/30 via-background/50 to-background pointer-events-none" />
      <div className="absolute inset-0 z-10 grid-pattern pointer-events-none opacity-30" />

      {/* Content */}
      <motion.div
        className="relative z-20 h-full flex flex-col items-center justify-center px-6"
        style={{ y }}
      >
        <motion.div
          className="text-center"
          style={{
            x: mousePosition.x * -20,
            y: mousePosition.y * -20,
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground tracking-[0.3em] uppercase text-sm mb-6"
          >
            Architecture & Design
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-foreground">Pavan S</span>{" "}
            <span className="text-primary">Mahadeva</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-xl mx-auto italic"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Designing Spaces That Speak
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link href="/portfolio">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-4 bg-transparent border border-primary/50 text-foreground overflow-hidden transition-all duration-500 hover:border-primary"
              >
                <span className="relative z-10 tracking-widest uppercase text-sm font-medium flex items-center gap-3">
                  Enter Portfolio
                </span>
                <motion.div
                  className="absolute inset-0 bg-primary/10"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
