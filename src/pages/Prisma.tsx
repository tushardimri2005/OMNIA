import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { FileText, Plus, Trash2, Edit2 } from 'lucide-react'

interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export default function Prisma() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Sample Note',
      content: 'This is a sample note. Start writing your ideas here!',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>({
    title: '',
    content: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingId
            ? { ...note, ...formData, updatedAt: new Date() }
            : note
        )
      )
      setEditingId(null)
    } else {
      const newNote: Note = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setNotes((prev) => [newNote, ...prev])
    }
    setFormData({ title: '', content: '' })
    setShowForm(false)
  }

  const startEdit = (note: Note) => {
    setFormData({ title: note.title, content: note.content })
    setEditingId(note.id)
    setShowForm(true)
  }

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Prisma</h1>
              <p className="text-slate-400">Notes & Ideas Capture</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({ title: '', content: '' })
              }}
              className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Note
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Note Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <textarea
                placeholder="Write your thoughts..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={8}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  {editingId ? 'Update' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({ title: '', content: '' })
                  }}
                  className="px-6 py-2 bg-glass-bg border border-glass-border rounded-lg text-slate-300 hover:bg-glass-bg/50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <GlassCard key={note.id}>
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-100 flex-1">{note.title}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(note)}
                    className="text-aurora-blue hover:text-aurora-cyan transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <p className="text-slate-300 mb-4 whitespace-pre-wrap">{note.content}</p>
              <p className="text-xs text-slate-500">
                Updated {note.updatedAt.toLocaleDateString()}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

