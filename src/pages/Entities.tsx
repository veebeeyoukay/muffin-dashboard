import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Building2 } from 'lucide-react'

interface BusinessEntity {
  id: string
  name: string
  entity_type: string
  status: string
  description: string | null
}

export function Entities() {
  const [entities, setEntities] = useState<BusinessEntity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEntities()
  }, [])

  async function fetchEntities() {
    const { data } = await supabase
      .from('business_entities')
      .select('*')
      .order('name')

    setEntities(data || [])
    setLoading(false)
  }

  if (loading) {
    return <div className="text-center py-8">Loading entities...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary flex items-center">
          <Building2 className="w-8 h-8 mr-3 text-accent" />
          Business Entities
        </h1>
        <p className="text-gray-500 mt-2">All business entities and ventures we're tracking</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entities.map((entity) => (
          <Card key={entity.id}>
            <CardHeader>
              <CardTitle className="text-lg">{entity.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Type</p>
                <p className="font-medium">{entity.entity_type}</p>
              </div>
              {entity.description && (
                <div>
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="text-sm text-gray-700">{entity.description}</p>
                </div>
              )}
              <Badge variant={entity.status === 'active' ? 'success' : 'default'}>
                {entity.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
