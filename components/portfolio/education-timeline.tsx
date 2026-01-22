"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"

const educationData = [
  {
    id: 1,
    year: "2023 - 2024",
    degree: "Master of Architecture",
    institution: "University of the West of England",
    location: " Bristol, England",
    description: "MSc in Construction Project Management,focused on planning, coordination, and delivery of construction projects.",
   
  },
  {
    id: 2,
    year: "2016 - 2021",
    degree: "Bachelor of Architecture",
    institution: "Mysore School of Architecture",
    location: "Mysore, India",
    description: "Foundation in classical and modern architectural theory. Minor in Environmental Studies.",
    
  },
  {
    id: 3,
    year: "2014 - 2016",
    degree: "Pre-University Course",
    institution: "Sadvidya Pre University College",
    location: "Mysore, India",
    description: "Focused on foundational academic development in science and mathematics—building analytical thinking, problem-solving skills.",
    
  },
  {
    id: 4,
    year: "2011 - 2014",
    degree: "Secondary School Education",
    institution: "Geetha Bharati School",
    location: "Mysore, India",
    description: "Focused on building strong academic foundations, discipline, and essential life skills through structured learning across core subjects.",
    
  },
]

function EducationBlock({ 
  data, 
  index, 
  isInView 
}: { 
  data: typeof educationData[0]
  index: number
  isInView: boolean 
}) {
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex ${isLeft ? 'justify-start' : 'justify-end'} mb-16 last:mb-0`}
    >
      {/* Connection line to center */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
        className={`absolute top-8 ${isLeft ? 'right-1/2' : 'left-1/2'} w-[calc(50%-2rem)] h-px bg-primary/30`}
        style={{ transformOrigin: isLeft ? 'right' : 'left' }}
      />

      {/* Content card */}
      <div className={`w-full md:w-5/12 ${isLeft ? 'pr-8 md:pr-16' : 'pl-8 md:pl-16'}`}>
        <motion.div
          whileHover={{ y: -5 }}
          className="group relative bg-card border border-border p-6 hover:border-primary/50 transition-all duration-300"
        >
          {/* Blueprint-style corner marks */}
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-primary/50" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-primary/50" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-primary/50" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-primary/50" />

          {/* Year badge */}
          <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 mb-4">
            <span className="text-primary text-xs tracking-widest font-mono">{data.year}</span>
          </div>

          {/* Degree */}
          <h3 className="text-xl font-display font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            {data.degree}
          </h3>

          {/* Institution */}
          <p className="text-primary font-medium mb-1">{data.institution}</p>
          <p className="text-muted-foreground text-sm mb-4">{data.location}</p>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {data.description}
          </p>

         

          {/* Building animation on hover */}
          <motion.div
            initial={{ height: 0 }}
            whileHover={{ height: "100%" }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 bottom-0 w-1 bg-primary"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function EducationTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Education</span>
            <div className="w-12 h-px bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Building <span className="text-primary">Knowledge</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A foundation built through rigorous study at world-renowned institutions
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-primary"
            />
          </div>

          {/* Center dots */}
          {educationData.map((_, index) => (
            <motion.div
              key={`dot-${index}`}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.2 + 0.2 }}
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-background border-2 border-primary"
              style={{ top: `${index * 25 + 8}%` }}
            >
              <div className="absolute inset-1 bg-primary animate-pulse" />
            </motion.div>
          ))}

          {/* Education blocks */}
          {educationData.map((education, index) => (
            <EducationBlock
              key={education.id}
              data={education}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
