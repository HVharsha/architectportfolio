import MainNav from "@/components/navigation/main-nav"
import ExperienceTimeline from "@/components/experience/experience-timeline"
import Link from "next/link"

export const metadata = {
  title: "Experience | Pavan S M Architect",
  description: "Professional journey and career milestones of architect Marcus Chen.",
}

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      
      {/* Hero header */}
      <section className="relative pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Journey</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Professional <span className="text-primary">Experience</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            From junior designer to founding principal—a journey built on curiosity, collaboration, and an unwavering commitment to design excellence.
          </p>
        </div>
      </section>
      
      <ExperienceTimeline />

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Let{"'"}s Build <span className="text-primary">Together</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Whether you{"'"}re planning a private residence or a landmark development, I{"'"}d love to hear about your vision.
          </p>
          <Link href="/contact">
            <button className="group relative px-8 py-4 bg-transparent border border-primary/50 text-foreground overflow-hidden transition-all duration-500 hover:border-primary">
              <span className="relative z-10 tracking-widest uppercase text-sm font-medium flex items-center gap-3">
                Start a Conversation
                <svg 
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-primary/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </section>
    </main>
  )
}
