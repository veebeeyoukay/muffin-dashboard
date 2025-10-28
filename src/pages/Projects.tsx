import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatCurrency } from '@/lib/utils'
import { Briefcase, Clock, DollarSign } from 'lucide-react'

interface Project {
  id: string
  title: string
  description: string | null
  status: string
  estimated_revenue: number | null
  revenue_timeframe: string | null
  time_invested_hours: number
  blockers: string | null
  partner_notes: string | null
  business_entities: { name: string } | null
}

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    const { data } = await supabase
      .from('projects')
      .select('*, business_entities(name)')
      .neq('status', 'completed')
      .order('priority', { ascending: false })

    setProjects(data || [])
    setLoading(false)
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
      in_progress: 'default',
      blocked: 'danger',
      ready_to_ship: 'warning',
      revenue_generating: 'success',
    }
    return colors[status] || 'default'
  }

  if (loading) {
    return <div className="text-center py-8">Loading projects...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary flex items-center">
            <Briefcase className="w-8 h-8 mr-3 text-accent" />
            Projects
          </h1>
          <p className="text-gray-500 mt-2">Track all active projects and their status</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projects.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-gray-500">
              No active projects. Add one via SQL Editor.
            </CardContent>
          </Card>
        ) : (
          projects.map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    {project.business_entities && (
                      <p className="text-sm text-gray-500 mt-1">{project.business_entities.name}</p>
                    )}
                  </div>
                  <Badge variant={getStatusColor(project.status)}>
                    {project.status.replace('_', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.description && (
                  <p className="text-gray-700">{project.description}</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.estimated_revenue && (
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="w-4 h-4 text-success" />
                      <span className="text-gray-500">Revenue:</span>
                      <span className="font-semibold text-success">{formatCurrency(project.estimated_revenue)}</span>
                      {project.revenue_timeframe && (
                        <span className="text-gray-400">({project.revenue_timeframe})</span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="text-gray-500">Time Invested:</span>
                    <span className="font-semibold">{project.time_invested_hours}h</span>
                  </div>
                </div>

                {project.blockers && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm font-semibold text-red-800">Blockers:</p>
                    <p className="text-sm text-red-700 mt-1">{project.blockers}</p>
                  </div>
                )}

                {project.partner_notes && (
                  <div className="p-3 bg-accent/5 border border-accent/20 rounded-lg">
                    <p className="text-sm font-semibold text-accent">Partner Notes:</p>
                    <p className="text-sm text-gray-700 mt-1">{project.partner_notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
