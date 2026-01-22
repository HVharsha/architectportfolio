import MainNav from "@/components/navigation/main-nav"
import AboutSection from "@/components/portfolio/about-section"
import EducationTimeline from "@/components/portfolio/education-timeline"
import Link from "next/link"

export default function PortfolioPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      
      {/* Hero header */}
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Portfolio</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            About <span className="text-primary">Me</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A glimpse into my journey, philosophy, and the education that shaped my approach to architecture.
          </p>
        </div>
      </section>
      
      <AboutSection />
      <EducationTimeline />
      
      {/* Navigation links */}
      <section className="py-20 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { href: "/projects", label: "Projects", description: "Explore my work" },
              { href: "/skills", label: "Skills", description: "Tools & expertise" },
              { href: "/experience", label: "Experience", description: "Professional journey" },
              { href: "/contact", label: "Contact", description: "Get in touch" },
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <div className="group p-6 border border-border hover:border-primary/50 bg-card transition-all duration-300">
                  <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                    {link.label}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">{link.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">View</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
