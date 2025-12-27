import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Plane, Plus, MapPin, Calendar, Trash2 } from 'lucide-react'

interface Trip {
  id: string
  destination: string
  startDate: string
  endDate: string
  notes?: string
  status: 'planned' | 'ongoing' | 'completed'
}

export default function Voyageur() {
  const [trips, setTrips] = useState<Trip[]>([
    {
      id: '1',
      destination: 'Paris, France',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'planned',
      notes: 'Summer vacation',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<Trip, 'id'>>({
    destination: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    notes: '',
    status: 'planned',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newTrip: Trip = {
      ...formData,
      id: Date.now().toString(),
    }
    setTrips((prev) => [...prev, newTrip])
    setFormData({
      destination: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      notes: '',
      status: 'planned',
    })
    setShowForm(false)
  }

  const deleteTrip = (id: string) => {
    setTrips((prev) => prev.filter((trip) => trip.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Voyageur</h1>
              <p className="text-slate-400">Travel Planning</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Trip
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Destination"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  placeholder="Start Date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
                <input
                  type="date"
                  placeholder="End Date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  required
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
              </div>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Trip['status'] })}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
              >
                <option value="planned">Planned</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
              <textarea
                placeholder="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-sky-500 to-blue-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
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
          {trips.map((trip) => (
            <GlassCard key={trip.id}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-semibold text-slate-100">{trip.destination}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          trip.status === 'planned'
                            ? 'bg-blue-500/20 text-blue-300'
                            : trip.status === 'ongoing'
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : 'bg-green-500/20 text-green-300'
                        }`}
                      >
                        {trip.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-400 mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(trip.startDate).toLocaleDateString()} -{' '}
                          {new Date(trip.endDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {trip.notes && <p className="text-slate-300">{trip.notes}</p>}
                  </div>
                </div>
                <button
                  onClick={() => deleteTrip(trip.id)}
                  className="text-red-400 hover:text-red-300 transition-colors ml-4"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

