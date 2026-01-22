"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface Skill {
  name: string
  category: string[]
  description: string
  proficiency: "Expert" | "Advanced" | "Proficient"
  logo?: string
}

const skills: Skill[] = [
  // Design Tools
  {
    name: "AutoCAD",
    category: ["Design"],
    description: "Industry-standard 2D drafting and technical drawing",
    proficiency: "Expert",
    logo: "/projects/logos/autocad.png",
  },
  {
    name: "Revit",
    category: ["Design"],
    description: "BIM modeling for comprehensive building documentation",
    proficiency: "Expert",
    logo: "/projects/logos/revit.png",
  },
  {
    name: "SketchUp",
    category: ["Design"],
    description: "Quick conceptual modeling and client presentations",
    proficiency: "Expert",
    logo: "/projects/logos/SketchUp.jpg",
  },
  {
    name: "Rhino 3D",
    category: ["Design"],
    description: "Complex NURBS modeling for organic forms",
    proficiency: "Advanced",
    logo: "/projects/logos/Rhino.png",
  },
  {
    name: "Grasshopper",
    category: ["Design"],
    description: "Parametric design and computational workflows",
    proficiency: "Advanced",
    logo: "/projects/logos/Grasshopper.png",
  },

  // Visualization & Rendering
  {
    name: "Lumion",
    category: ["Visualization", "Rendering"],
    description: "Real-time architectural visualization, rendering, and animation",
    proficiency: "Advanced",
    logo: "/projects/logos/Lumion.jpg",
  },
  {
    name: "Enscape",
    category: ["Visualization", "Rendering"],
    description: "Real-time rendering and immersive walkthroughs from BIM models",
    proficiency: "Advanced",
    logo: "/projects/logos/enscape.jpg",
  },

  // Post-Production
  {
    name: "Adobe Photoshop",
    category: ["Post-Production"],
    description:
      "Render post-processing, color correction, image editing, and presentation enhancement",
    proficiency: "Advanced",
    logo: "/projects/logos/photoshop.png",
  },

  // BIM Coordination & Project Management
  {
    name: "Navisworks",
    category: ["BIM Coordination"],
    description:
      "Clash detection, model coordination, construction sequencing (4D), and multidisciplinary model review",
    proficiency: "Advanced",
    logo: "/projects/logos/navisworks.png",
  },
]

const categories = [
  "All",
  "Design",
  "Visualization",
  "Rendering",
  "Post-Production",
  "BIM Coordination",
] as const

type Category = typeof categories[number]

const proficiencyColors = {
  Expert: "bg-primary text-primary-foreground",
  Advanced: "bg-accent text-accent-foreground",
  Proficient: "bg-secondary text-secondary-foreground",
}

export default function SkillsOrbital() {
  const [activeCategory, setActiveCategory] = useState<Category>("All")
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)

  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category.includes(activeCategory))

  return (
    <section ref={sectionRef} className="relative py-20 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 blueprint-grid opacity-20" />

      <div className="max-w-6xl mx-auto">
        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-6 py-2 text-sm tracking-wider uppercase transition-colors ${
                activeCategory === category
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeSkillCategory"
                  className="absolute bottom-0 left-0 right-0 h-px bg-primary"
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                onClick={() =>
                  setSelectedSkill(
                    selectedSkill?.name === skill.name ? null : skill
                  )
                }
                className="cursor-pointer"
              >
                <div
                  className={`relative p-6 bg-card border transition-all ${
                    selectedSkill?.name === skill.name
                      ? "border-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {/* Logo + Name */}
                  <div className="flex items-center gap-3 mb-2">
                    {skill.logo && (
                      <Image
                        src={skill.logo}
                        alt={skill.name}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    )}
                    <h3 className="text-foreground font-medium">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Categories */}
                  <p className="text-muted-foreground text-xs mb-3">
                    {skill.category
                      .map((cat) =>
                        cat === "BIM Coordination"
                          ? "BIM Coordination & Project Management"
                          : cat
                      )
                      .join(" · ")}
                  </p>

                  {/* Proficiency */}
                  <span
                    className={`inline-block px-2 py-1 text-xs tracking-wider ${proficiencyColors[skill.proficiency]}`}
                  >
                    {skill.proficiency}
                  </span>

                  {/* Expanded Description */}
                  <AnimatePresence>
                    {selectedSkill?.name === skill.name && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-muted-foreground text-sm mt-4 pt-4 border-t border-border"
                      >
                        {skill.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
