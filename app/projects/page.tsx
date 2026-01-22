import MainNav from "@/components/navigation/main-nav"
import ProjectsGallery from "@/components/projects/projects-gallery"

export const metadata = {
  title: "Projects | Pavan S M Architect",
  description: "Explore the architectural portfolio of Marcus Chen - residential, commercial, urban, and conceptual projects.",
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      
      {/* Hero header */}
      <section className="relative pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Portfolio</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Selected <span className="text-primary">Works</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A curated collection of residential, commercial, and conceptual projects that define my architectural practice.
          </p>
        </div>
      </section>
      
      <ProjectsGallery />
    </main>
  )
}
