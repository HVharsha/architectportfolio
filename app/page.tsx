import HeroSection from "../components/landing/hero-section"
import MainNav from "../components/navigation/main-nav"

export default function Home() {
  return (
    <main className="relative">
      <MainNav />
      <HeroSection />
    </main>
  )
}
