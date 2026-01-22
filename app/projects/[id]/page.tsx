import { notFound } from "next/navigation"
import { projects } from "@/lib/projects-data"
import MainNav from "@/components/navigation/main-nav"
import ProjectDetailContent from "@/components/projects/project-detail-content"

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  
  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} | Pavan S M Architect`,
    description: project.description,
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    notFound()
  }

  return (
    <main className="relative min-h-screen bg-background">
      <MainNav />
      <ProjectDetailContent project={project} />
    </main>
  )
}
