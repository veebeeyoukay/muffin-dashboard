import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { getRelativeTime, formatDate } from '@/lib/utils'
import { Clock } from 'lucide-react'

interface ActivityItem {
  id: string
  activity_type: string
  description: string
  created_at: string
  profiles: { full_name: string } | null
}

export function Activity() {
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchActivity()
  }, [])

  async function fetchActivity() {
    const { data } = await supabase
      .from('activity_log')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false })
      .limit(100)

    setActivities(data || [])
    setLoading(false)
  }

  if (loading) {
    return <div className="text-center py-8">Loading activity...</div>
  }

  const getActivityColor = (type: string) => {
    if (type.includes('created')) return 'success'
    if (type.includes('updated') || type.includes('changed')) return 'warning'
    if (type.includes('login')) return 'secondary'
    return 'default'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary flex items-center">
          <Clock className="w-8 h-8 mr-3 text-accent" />
          Activity Log
        </h1>
        <p className="text-gray-500 mt-2">Complete history of all changes and updates</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {activities.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No activity yet</p>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
                >
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-primary font-medium">{activity.description}</p>
                        {activity.profiles && (
                          <p className="text-xs text-gray-500 mt-1">by {activity.profiles.full_name}</p>
                        )}
                      </div>
                      <Badge variant={getActivityColor(activity.activity_type)} className="flex-shrink-0">
                        {activity.activity_type.replace(/_/g, ' ')}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      {getRelativeTime(activity.created_at)} • {formatDate(activity.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
