import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Link2, Plus, ExternalLink, Trash2, Tag } from 'lucide-react'

interface Bookmark {
  id: string
  title: string
  url: string
  description?: string
  tags: string[]
}

export default function Beacon() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([
    {
      id: '1',
      title: 'Example Bookmark',
      url: 'https://example.com',
      description: 'A sample bookmark',
      tags: ['web', 'example'],
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<Bookmark, 'id'>>({
    title: '',
    url: '',
    description: '',
    tags: [],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newBookmark: Bookmark = {
      ...formData,
      id: Date.now().toString(),
    }
    setBookmarks((prev) => [...prev, newBookmark])
    setFormData({ title: '', url: '', description: '', tags: [] })
    setShowForm(false)
  }

  const deleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
              <Link2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Beacon</h1>
              <p className="text-slate-400">Personal Link Hub</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Link
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <input
                type="url"
                placeholder="URL"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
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
                  className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bookmarks.map((bookmark) => (
            <GlassCard key={bookmark.id}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">{bookmark.title}</h3>
                  {bookmark.description && (
                    <p className="text-sm text-slate-400 mb-3">{bookmark.description}</p>
                  )}
                  <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-aurora-blue hover:text-aurora-cyan flex items-center gap-2 text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {bookmark.url}
                  </a>
                </div>
                <button
                  onClick={() => deleteBookmark(bookmark.id)}
                  className="text-red-400 hover:text-red-300 transition-colors ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              {bookmark.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {bookmark.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-aurora-blue/20 text-aurora-blue rounded flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

