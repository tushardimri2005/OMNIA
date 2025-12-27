import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Heart, Plus, Activity, Droplet, Moon } from 'lucide-react'

interface HealthRecord {
  id: string
  type: 'exercise' | 'water' | 'sleep' | 'weight'
  value: number
  unit: string
  date: string
  notes?: string
}

export default function Elan() {
  const [records, setRecords] = useState<HealthRecord[]>([
    {
      id: '1',
      type: 'exercise',
      value: 30,
      unit: 'minutes',
      date: new Date().toISOString().split('T')[0],
      notes: 'Morning run',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<HealthRecord, 'id'>>({
    type: 'exercise',
    value: 0,
    unit: 'minutes',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newRecord: HealthRecord = {
      ...formData,
      id: Date.now().toString(),
    }
    setRecords((prev) => [...prev, newRecord])
    setFormData({
      type: 'exercise',
      value: 0,
      unit: 'minutes',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    })
    setShowForm(false)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'exercise':
        return <Activity className="w-5 h-5" />
      case 'water':
        return <Droplet className="w-5 h-5" />
      case 'sleep':
        return <Moon className="w-5 h-5" />
      default:
        return <Heart className="w-5 h-5" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'exercise':
        return 'Exercise'
      case 'water':
        return 'Water Intake'
      case 'sleep':
        return 'Sleep'
      case 'weight':
        return 'Weight'
      default:
        return type
    }
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Elan</h1>
              <p className="text-slate-400">Health & Wellness</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Record
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                value={formData.type}
                onChange={(e) => {
                  const type = e.target.value as HealthRecord['type']
                  setFormData({
                    ...formData,
                    type,
                    unit:
                      type === 'exercise'
                        ? 'minutes'
                        : type === 'water'
                        ? 'glasses'
                        : type === 'sleep'
                        ? 'hours'
                        : 'lbs',
                  })
                }}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
              >
                <option value="exercise">Exercise</option>
                <option value="water">Water Intake</option>
                <option value="sleep">Sleep</option>
                <option value="weight">Weight</option>
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Value"
                  value={formData.value || ''}
                  onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                  required
                  min="0"
                  step="0.1"
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
                />
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
              </div>
              <textarea
                placeholder="Notes (optional)"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2 bg-glass-bg border border-glass-border rounded-lg text-slate-300 hover:bg-glass-bg/50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        <div className="space-y-4">
          {records.map((record) => (
            <GlassCard key={record.id}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white">
                  {getTypeIcon(record.type)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    {getTypeLabel(record.type)}
                  </h3>
                  <p className="text-2xl font-bold text-aurora-blue mb-2">
                    {record.value} {record.unit}
                  </p>
                  {record.notes && (
                    <p className="text-slate-400 mb-2">{record.notes}</p>
                  )}
                  <p className="text-sm text-slate-500">
                    {new Date(record.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

