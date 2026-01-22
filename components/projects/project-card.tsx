"use client"

import React from "react"

import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/lib/projects-data"

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer"
    >
      <Link href={`/projects/${project.id}`}>
        <div 
          className="relative aspect-[4/5] overflow-hidden bg-card border border-border transition-all duration-500 group-hover:border-primary/50"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Image */}
          <Image
            src={project.thumbnail || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

          {/* Category badge */}
          <div 
            className="absolute top-4 left-4"
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs tracking-widest uppercase">
              {project.category}
            </span>
          </div>

          {/* Status badge */}
          {project.status !== "Completed" && (
            <div 
              className="absolute top-4 right-4"
              style={{ transform: "translateZ(40px)" }}
            >
              <span className={`px-3 py-1 text-xs tracking-widest uppercase ${
                project.status === "In Progress" 
                  ? "bg-accent text-accent-foreground" 
                  : "bg-secondary text-secondary-foreground"
              }`}>
                {project.status}
              </span>
            </div>
          )}

          {/* Content */}
          <div 
            className="absolute bottom-0 left-0 right-0 p-6"
            style={{ transform: "translateZ(30px)" }}
          >
            {/* Year and location */}
            <div className="flex items-center gap-4 mb-3 text-muted-foreground text-sm">
              <span>{project.year}</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>{project.location}</span>
            </div>

            {/* Title */}
            <h3 
              className="text-2xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {project.description}
            </p>

            {/* View project link */}
            <motion.div 
              className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100"
              initial={{ x: -10 }}
              whileHover={{ x: 0 }}
            >
              <span className="text-sm tracking-wider uppercase">View Project</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>
    </motion.div>
  )
}
