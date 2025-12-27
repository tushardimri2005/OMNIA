import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { BookOpen, Plus, Trash2, Calendar } from 'lucide-react'

interface JournalEntry {
  id: string
  title: string
  content: string
  date: Date
  mood?: string
}

export default function Saga() {
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      title: 'First Entry',
      content: 'Welcome to your journal. Start documenting your thoughts and experiences.',
      date: new Date(),
      mood: 'happy',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<JournalEntry, 'id' | 'date'>>({
    title: '',
    content: '',
    mood: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newEntry: JournalEntry = {
      ...formData,
      id: Date.now().toString(),
      date: new Date(),
    }
    setEntries((prev) => [newEntry, ...prev])
    setFormData({ title: '', content: '', mood: '' })
    setShowForm(false)
  }

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Saga</h1>
              <p className="text-slate-400">Journal & Diary</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Entry
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Entry Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <select
                value={formData.mood}
                onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
              >
                <option value="">Select mood (optional)</option>
                <option value="happy">😊 Happy</option>
                <option value="sad">😢 Sad</option>
                <option value="excited">🤩 Excited</option>
                <option value="calm">😌 Calm</option>
                <option value="anxious">😰 Anxious</option>
                <option value="grateful">🙏 Grateful</option>
              </select>
              <textarea
                placeholder="Write your thoughts..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={10}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue font-serif"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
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
          {entries.map((entry) => (
            <GlassCard key={entry.id}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-slate-100 mb-2">{entry.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{entry.date.toLocaleDateString()}</span>
                    </div>
                    {entry.mood && (
                      <span className="px-2 py-1 bg-rose-500/20 text-rose-300 rounded">
                        {entry.mood}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <p className="text-slate-300 whitespace-pre-wrap font-serif leading-relaxed">
                {entry.content}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

