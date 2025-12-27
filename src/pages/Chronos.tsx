import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Calendar, Clock, Plus } from 'lucide-react'

interface Event {
  id: string
  title: string
  date: string
  time: string
  description?: string
}

export default function Chronos() {
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Sample Event',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      description: 'A sample calendar event',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<Event, 'id'>>({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newEvent: Event = {
      ...formData,
      id: Date.now().toString(),
    }
    setEvents((prev) => [...prev, newEvent])
    setFormData({
      title: '',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      description: '',
    })
    setShowForm(false)
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Chronos</h1>
              <p className="text-slate-400">Time Tracking & Calendar</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Event
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Event Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
              </div>
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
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
          {events.map((event) => (
            <GlassCard key={event.id}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">{event.title}</h3>
                  {event.description && (
                    <p className="text-slate-400 mb-3">{event.description}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

