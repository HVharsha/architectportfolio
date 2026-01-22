import MainNav from "@/components/navigation/main-nav"
import ContactForm from "@/components/contact/contact-form"
import Footer from "@/components/navigation/footer"

export const metadata = {
  title: "Contact | Pavan S M Architect",
  description: "Get in touch with Marcus Chen Architecture Studio. Let's discuss your architectural vision.",
}

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      
      {/* Hero header */}
      <section className="relative pt-32 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary text-sm tracking-widest uppercase">Contact</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Ready to transform your vision into reality? I{"'"}d love to hear from you and explore how we can collaborate on your next project.
          </p>
        </div>
      </section>
      
      <ContactForm />
      <Footer />
    </main>
  )
}
