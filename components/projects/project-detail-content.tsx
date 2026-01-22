"use client"
import { useState } from "react"
import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/lib/projects-data"

interface ProjectDetailContentProps {
  project: Project
}

export default function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])

  return (
    <article>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div 
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0"
        >
          <Image
            src={project.thumbnail || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/30" />
        </motion.div>

        <motion.div 
          style={{ opacity: heroOpacity }}
          className="relative z-10 h-full flex items-end pb-20 px-6"
        >
          <div className="max-w-7xl mx-auto w-full">
            {/* Back link */}
            <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span className="text-sm tracking-wider uppercase">Back to Projects</span>
            </Link>

            {/* Category */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className="px-4 py-1 bg-primary text-primary-foreground text-sm tracking-widest uppercase">
                {project.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </motion.h1>

            {/* Meta info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{project.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span>{project.area}</span>
              </div>
              <div className={`px-3 py-1 text-xs tracking-widest uppercase ${
                project.status === "Completed" 
                  ? "bg-primary/20 text-primary" 
                  : project.status === "In Progress"
                    ? "bg-accent/20 text-accent"
                    : "bg-secondary text-secondary-foreground"
              }`}>
                {project.status}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-muted-foreground text-xs tracking-widest uppercase">Scroll to Explore</span>
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Description */}
      <DescriptionSection description={project.description} />

      {/* Concept & Approach */}
      <ConceptSection concept={project.concept} approach={project.approach} />

      {/* Image Gallery */}
      <GallerySection images={project.images} title={project.title} />

      {/* Materials & Tools */}
      <MaterialsSection materials={project.materials} tools={project.tools} client={project.client} />

      {/* Navigation */}
      <NavigationSection />
    </article>
  )
}

function DescriptionSection({ description }: { description: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-3xl lg:text-4xl font-display text-foreground leading-relaxed"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}

function ConceptSection({ concept, approach }: { concept: string; approach: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-6 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Concept</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{concept}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-accent" />
            <span className="text-accent text-sm tracking-widest uppercase">Approach</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{approach}</p>
        </motion.div>
      </div>
    </section>
  )
}

function ImageViewer({
  image,
  onClose,
}: {
  image: string
  onClose: () => void
}) {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef({ x: 0, y: 0 })

  const onPointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return
    setDragging(true)
    start.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    setPosition({
      x: e.clientX - start.current.x,
      y: e.clientY - start.current.y,
    })
  }

  const onPointerUp = () => {
    setDragging(false)
  }

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/90 flex flex-col items-center justify-center"
      onClick={onClose}
    >
      {/* FULLSCREEN IMAGE WRAPPER */}
      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt="Fullscreen View"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          draggable={false}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            cursor: zoom > 1 ? "grab" : "default",
          }}
          className="w-full h-full object-contain transition-transform duration-200 ease-out select-none"
        />
      </div>

      {/* CONTROLS */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-8 flex items-center gap-6 px-8 py-4
                   bg-white/10 backdrop-blur-md
                   border border-white/20
                   rounded-full shadow-xl"
      >
        {/* Zoom Out */}
        <button
          onClick={() => {
            setZoom((z) => Math.max(1, z - 0.2))
            if (zoom <= 1.2) setPosition({ x: 0, y: 0 })
          }}
          className="w-12 h-12 rounded-full bg-black/40 text-white text-2xl
                     hover:bg-primary transition-all"
        >
          −
        </button>

        {/* Zoom In */}
        <button
          onClick={() => setZoom((z) => z + 0.2)}
          className="w-14 h-14 rounded-full bg-primary text-primary-foreground
                     text-3xl shadow-lg hover:scale-110 transition-all"
        >
          +
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-black/40 text-white text-xl
                     hover:bg-red-500 transition-all"
        >
          ✕
        </button>
      </div>

      <p className="absolute bottom-2 text-xs tracking-widest uppercase text-muted-foreground">
        Drag to move • Zoom to explore
      </p>
    </div>
  )
}


function GallerySection({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeImage, setActiveImage] = useState<string | null>(null)

  const scroll = (dir: "next" | "prev") => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: dir === "next" ? 600 : -600,
      behavior: "smooth",
    })
  }

  return (
    <section ref={ref} className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Gallery</span>
            <div className="w-12 h-px bg-primary" />
          </div>
        </motion.div>

        {/* Scroll buttons */}
        <button
          onClick={() => scroll("prev")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur px-4 py-3 border border-border hover:border-primary"
        >
          ‹
        </button>

        <button
          onClick={() => scroll("next")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur px-4 py-3 border border-border hover:border-primary"
        >
          ›
        </button>

        {/* Horizontal scroll gallery */}
        <div
          ref={scrollRef}
          className="overflow-x-auto pb-6 -mx-6 px-6 scroll-smooth"
        >
          <div className="flex gap-6 w-max">
            {images.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative w-[80vw] md:w-[50vw] lg:w-[40vw] aspect-[4/3] flex-shrink-0 cursor-zoom-in"
                onClick={() => setActiveImage(image)}
              >
                <Image
                  src={image}
                  alt={`${title} - Image ${index + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 border border-border hover:border-primary transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground text-sm mt-4">
          Use arrows or scroll horizontally • Click image to zoom
        </p>
      </div>

      {/* Fullscreen Viewer */}
      {activeImage && (
        <ImageViewer image={activeImage} onClose={() => setActiveImage(null)} />
      )}
    </section>
  )
}


function MaterialsSection({ materials, tools, client }: { materials: string[]; tools: string[]; client: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-6 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-sm tracking-widest uppercase text-primary mb-6">Materials</h3>
          <ul className="space-y-3">
            {materials.map((material) => (
              <li key={material} className="flex items-center gap-3 text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary" />
                {material}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-sm tracking-widest uppercase text-accent mb-6">Tools Used</h3>
          <ul className="space-y-3">
            {tools.map((tool) => (
              <li key={tool} className="flex items-center gap-3 text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-accent" />
                {tool}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-6">Client</h3>
          <p className="text-foreground text-lg">{client}</p>
        </motion.div>
      </div>
    </section>
  )
}

function NavigationSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link href="/projects" className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
          <svg className="w-5 h-5 group-hover:-translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          <span className="tracking-wider uppercase text-sm">All Projects</span>
        </Link>

        <Link href="/contact" className="group flex items-center gap-4">
          <span className="tracking-wider uppercase text-sm text-primary">Start a Project</span>
          <svg className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
