import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatCurrency, formatDate } from '@/lib/utils'
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react'

interface FinancialSnapshot {
  id: string
  month: string
  cash_balance: number
  money_in: number
  money_out: number
  notes: string | null
  business_entities: { name: string } | null
}

export function Finances() {
  const [snapshots, setSnapshots] = useState<FinancialSnapshot[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFinances()
  }, [])

  async function fetchFinances() {
    const { data } = await supabase
      .from('financial_snapshots')
      .select('*, business_entities(name)')
      .order('month', { ascending: false })

    setSnapshots(data || [])
    setLoading(false)
  }

  if (loading) {
    return <div className="text-center py-8">Loading financial data...</div>
  }

  const totalCash = snapshots.reduce((sum, s) => sum + Number(s.cash_balance), 0)
  const totalIn = snapshots.reduce((sum, s) => sum + Number(s.money_in), 0)
  const totalOut = snapshots.reduce((sum, s) => sum + Number(s.money_out), 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary flex items-center">
          <DollarSign className="w-8 h-8 mr-3 text-success" />
          Finances
        </h1>
        <p className="text-gray-500 mt-2">Financial overview per entity</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-500">Total Cash Balance</p>
            <p className="text-3xl font-bold text-primary mt-2">{formatCurrency(totalCash)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-success" />
              <div>
                <p className="text-sm font-medium text-gray-500">Total Money In</p>
                <p className="text-2xl font-bold text-success mt-1">{formatCurrency(totalIn)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingDown className="w-6 h-6 text-danger" />
              <div>
                <p className="text-sm font-medium text-gray-500">Total Money Out</p>
                <p className="text-2xl font-bold text-danger mt-1">{formatCurrency(totalOut)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Snapshots */}
      <div className="space-y-4">
        {snapshots.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-gray-500">
              No financial snapshots yet. Add one via SQL Editor.
            </CardContent>
          </Card>
        ) : (
          snapshots.map((snapshot) => (
            <Card key={snapshot.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{formatDate(snapshot.month)}</CardTitle>
                    {snapshot.business_entities && (
                      <p className="text-sm text-gray-500 mt-1">{snapshot.business_entities.name}</p>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Cash Balance</p>
                    <p className="text-2xl font-bold text-primary">{formatCurrency(snapshot.cash_balance)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Money In</p>
                    <p className="text-xl font-semibold text-success">{formatCurrency(snapshot.money_in)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Money Out</p>
                    <p className="text-xl font-semibold text-danger">{formatCurrency(snapshot.money_out)}</p>
                  </div>
                </div>
                {snapshot.notes && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">{snapshot.notes}</p>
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
