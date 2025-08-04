import { Metadata } from 'next'
import { ProjectsDashboard } from '@/components/dashboard/projects-dashboard'

export const metadata: Metadata = {
  title: 'Projects Dashboard | eBook Rebranding Generator',
  description: 'Manage your PLR content transformation projects',
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <ProjectsDashboard />
    </div>
  )
}
