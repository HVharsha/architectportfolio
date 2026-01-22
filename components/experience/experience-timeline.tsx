"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

interface Experience {
  id: number
  company: string
  role: string
  duration: string
  location: string
  description: string
  contributions: string[]
  projects?: string[]
}

const experiences: Experience[] = [
  {
    id: 1,
    company: "Chen Architecture Studio",
    role: "Founder & Principal Architect",
    duration: "2018 - Present",
    location: "Los Angeles, CA",
    description: "Founded and lead a boutique architecture practice focused on sustainable residential and mixed-use projects.",
    contributions: [
      "Led design and delivery of 40+ projects across three continents",
      "Built a team of 12 architects and designers",
      "Developed signature approach to bioclimatic design",
      "Secured partnerships with leading sustainable material suppliers",
    ],
    projects: ["Horizon Residence", "Urban Canopy Tower", "Desert Light Pavilion"],
  },
  {
    id: 2,
    company: "Foster + Partners",
    role: "Senior Associate",
    duration: "2014 - 2018",
    location: "London, UK",
    description: "Led teams on landmark cultural and commercial projects, focusing on complex facades and sustainable systems.",
    contributions: [
      "Design lead on $800M cultural center in Abu Dhabi",
      "Pioneered new parametric facade design workflows",
      "Mentored junior architects in computational design",
      "Contributed to firm-wide sustainability initiatives",
    ],
    projects: ["Zayed National Museum", "Bloomberg European HQ"],
  },
  {
    id: 3,
    company: "Bjarke Ingels Group (BIG)",
    role: "Project Architect",
    duration: "2010 - 2014",
    location: "Copenhagen, Denmark",
    description: "Worked on innovative mixed-use and residential projects known for their bold formal expression.",
    contributions: [
      "Key design team member on award-winning housing project",
      "Developed innovative structural solutions for cantilevered forms",
      "Coordinated international consultant teams",
      "Presented projects to planning authorities and clients",
    ],
    projects: ["8 House", "VIA 57 West"],
  },
  {
    id: 4,
    company: "Kohn Pedersen Fox",
    role: "Junior Designer Intern",
    duration: "Feb 2021 - July 2021",
    location: "Mysore, India",
    description: "First professional role working on Mid-scale commercial and institutional projects.",
    contributions: [
      "Contributed to competition-winning tower designs",
      "Developed expertise in high-rise structural systems",
      "Created presentation materials for client meetings",
      "Assisted in construction administration phases",
    ],
  },
]

function ExperienceCard({ 
  experience, 
  index, 
  isInView 
}: { 
  experience: Experience
  index: number
  isInView: boolean 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      {/* Floor number indicator */}
      <div className="absolute -left-16 top-0 hidden lg:flex flex-col items-center">
        <div className="w-8 h-8 border border-primary flex items-center justify-center">
          <span className="text-primary text-sm font-mono">{String(experiences.length - index).padStart(2, '0')}</span>
        </div>
        <div className="w-px h-full bg-border absolute top-8" />
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ x: 10 }}
        className="group relative bg-card border border-border p-8 hover:border-primary/50 transition-all duration-300"
      >
        {/* Building block effect - left bar */}
        <motion.div
          initial={{ height: 0 }}
          animate={isInView ? { height: "100%" } : {}}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          className="absolute left-0 top-0 w-1 bg-primary"
        />

        {/* Blueprint corners */}
        <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-primary/40 group-hover:border-primary transition-colors" />
        <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-primary/40 group-hover:border-primary transition-colors" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-primary/40 group-hover:border-primary transition-colors" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-primary/40 group-hover:border-primary transition-colors" />

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            {/* Duration badge */}
            <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 mb-4">
              <span className="text-primary text-xs tracking-widest font-mono">{experience.duration}</span>
            </div>

            {/* Role */}
            <h3 className="text-2xl font-display font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              {experience.role}
            </h3>

            {/* Company */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-primary font-medium">{experience.company}</span>
              <span className="text-muted-foreground text-sm">{experience.location}</span>
            </div>

            {/* Description */}
            <p className="text-muted-foreground mb-6">{experience.description}</p>

            {/* Key contributions */}
            <div className="mb-6">
              <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-3">Key Contributions</h4>
              <ul className="space-y-2">
                {experience.contributions.map((contribution) => (
                  <li key={contribution} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <div className="w-1.5 h-1.5 bg-primary mt-2 flex-shrink-0" />
                    {contribution}
                  </li>
                ))}
              </ul>
            </div>

            {/* Notable projects */}
            {experience.projects && (
              <div>
                <h4 className="text-sm tracking-widest uppercase text-muted-foreground mb-3">Notable Projects</h4>
                <div className="flex flex-wrap gap-2">
                  {experience.projects.map((project) => (
                    <span
                      key={project}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const buildingHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section ref={sectionRef} className="relative py-20 px-6">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="max-w-4xl mx-auto relative">
        {/* Vertical building structure indicator - desktop only */}
        <div className="absolute -left-8 top-0 bottom-0 hidden lg:block">
          <div className="w-px h-full bg-border relative">
            <motion.div
              style={{ height: buildingHeight }}
              className="absolute top-0 left-0 w-full bg-primary"
            />
          </div>
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-muted-foreground text-sm mb-4">
            Building expertise through {experiences.length} transformative chapters
          </p>
        </motion.div>

        {/* Experience cards */}
        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
