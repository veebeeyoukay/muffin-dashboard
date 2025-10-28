import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatCurrency, getRelativeTime } from '@/lib/utils'
import { Building2, Briefcase, TrendingUp, AlertCircle, Clock } from 'lucide-react'

interface BusinessEntity {
  id: string
  name: string
  entity_type: string
  status: string
}

interface Project {
  id: string
  title: string
  status: string
  estimated_revenue: number | null
  business_entities: { name: string } | null
}

interface PipelineItem {
  id: string
  client_name: string
  estimated_value: number
  stage: string
  probability: number
}

interface ActivityItem {
  id: string
  activity_type: string
  description: string
  created_at: string
}

export function Dashboard() {
  const [entities, setEntities] = useState<BusinessEntity[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [pipeline, setPipeline] = useState<PipelineItem[]>([])
  const [activity, setActivity] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  async function fetchDashboardData() {
    try {
      // Fetch business entities
      const { data: entitiesData } = await supabase
        .from('business_entities')
        .select('*')
        .eq('status', 'active')
        .order('name')

      // Fetch projects
      const { data: projectsData } = await supabase
        .from('projects')
        .select('*, business_entities(name)')
        .in('status', ['in_progress', 'blocked', 'ready_to_ship', 'revenue_generating'])
        .order('priority', { ascending: false })
        .limit(5)

      // Fetch pipeline
      const { data: pipelineData } = await supabase
        .from('income_pipeline')
        .select('*')
        .neq('stage', 'paid')
        .order('estimated_value', { ascending: false })
        .limit(5)

      // Fetch recent activity
      const { data: activityData } = await supabase
        .from('activity_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)

      setEntities(entitiesData || [])
      setProjects(projectsData || [])
      setPipeline(pipelineData || [])
      setActivity(activityData || [])
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const stats = {
    totalProjects: projects.length,
    blockedProjects: projects.filter(p => p.status === 'blocked').length,
    pipelineValue: pipeline.reduce((sum, item) => sum + (item.estimated_value * item.probability / 100), 0),
    activeEntities: entities.length,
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
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-primary">Welcome Back</h1>
        <p className="text-gray-500 mt-2">Here's what's happening with our partnership</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Active Projects</p>
                <p className="text-3xl font-bold text-primary mt-2">{stats.totalProjects}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Pipeline Value</p>
                <p className="text-3xl font-bold text-success mt-2">{formatCurrency(stats.pipelineValue)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Business Entities</p>
                <p className="text-3xl font-bold text-primary mt-2">{stats.activeEntities}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Blocked Projects</p>
                <p className="text-3xl font-bold text-danger mt-2">{stats.blockedProjects}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-danger" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Business Entities Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="w-6 h-6 mr-2 text-accent" />
            Business Entities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {entities.map((entity) => (
              <div
                key={entity.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-accent transition-colors"
              >
                <h4 className="font-semibold text-primary">{entity.name}</h4>
                <p className="text-sm text-gray-500 mt-1">{entity.entity_type}</p>
                <Badge variant="success" className="mt-2">Active</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Projects & Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="w-6 h-6 mr-2 text-accent" />
              Active Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {projects.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No active projects</p>
              ) : (
                projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-3 border border-gray-200 rounded-lg hover:border-accent transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-primary">{project.title}</h4>
                        {project.business_entities && (
                          <p className="text-xs text-gray-500 mt-1">{project.business_entities.name}</p>
                        )}
                      </div>
                      <Badge variant={getStatusColor(project.status)} className="ml-2">
                        {project.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    {project.estimated_revenue && (
                      <p className="text-sm text-success font-medium mt-2">
                        {formatCurrency(project.estimated_revenue)}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Income Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-success" />
              Income Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pipeline.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No pipeline items</p>
              ) : (
                pipeline.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 border border-gray-200 rounded-lg hover:border-accent transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-primary">{item.client_name}</h4>
                        <p className="text-xs text-gray-500 mt-1 capitalize">{item.stage}</p>
                      </div>
                      <Badge variant="secondary" className="ml-2">
                        {item.probability}%
                      </Badge>
                    </div>
                    <p className="text-sm text-success font-medium mt-2">
                      {formatCurrency(item.estimated_value)} • Weighted: {formatCurrency(item.estimated_value * item.probability / 100)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-6 h-6 mr-2 text-accent" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activity.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent activity</p>
            ) : (
              activity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm text-primary">{item.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{getRelativeTime(item.created_at)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
