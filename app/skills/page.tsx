import MainNav from "@/components/navigation/main-nav"
import SkillsOrbital from "@/components/skills/skills-orbital"

export const metadata = {
  title: "Skills | Pavan S M Architect",
  description: "Tools, technologies, and expertise that power Marcus Chen's architectural practice.",
}

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      
      {/* Hero header */}
      <section className="relative pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Expertise</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Tools & <span className="text-primary">Skills</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A comprehensive toolkit spanning design, visualization, and project delivery—each tool mastered to bring architectural visions to life.
          </p>
        </div>
      </section>
      
      <SkillsOrbital />

      {/* Additional info */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-sm tracking-widest uppercase text-primary mb-4">Certifications</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>LEED AP BD+C</li>
              <li>NCARB Certified</li>
              <li>Autodesk Certified Professional</li>
              <li>Passive House Certified Designer</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm tracking-widest uppercase text-accent mb-4">Specializations</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>BIM Coordination & Project Documentation</li>
              <li>Construction Project Management</li>
              <li>Interior Design & Space Planning</li>
              <li>Residential Architecture & House Planning</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">Languages</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>Kannada (Native)</li>
              <li>English (Native)</li>
              <li>Hindi (Conversational)</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
