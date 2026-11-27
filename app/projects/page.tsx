import Navbar from '@/components/Navbar'
import ProjectList from '@/components/ProjectList'

export const metadata = {
  title: 'Portofolio | Nadia Delima Putri, S.K.M.',
  description: 'Magang, praktik belajar lapangan, organisasi, pelatihan, dan pencapaian',
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <ProjectList />
      
      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-[var(--card-border)] mt-20">
        <p className="text-[var(--muted)] text-sm">
          © {new Date().getFullYear()} Nadia Delima Putri, S.K.M. All rights reserved.
        </p>
      </footer>
    </main>
  )
}
