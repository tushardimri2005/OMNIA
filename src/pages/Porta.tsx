import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Folder, File, Upload, Trash2, Download } from 'lucide-react'

interface Document {
  id: string
  name: string
  type: string
  size: number
  uploadedAt: Date
}

export default function Porta() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'sample-document.pdf',
      type: 'application/pdf',
      size: 1024 * 500, // 500 KB
      uploadedAt: new Date(),
    },
  ])
  const [folders, setFolders] = useState<string[]>(['Personal', 'Work', 'Archive'])

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const newDoc: Document = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date(),
      }
      setDocuments((prev) => [...prev, newDoc])
    })
  }

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center">
              <Folder className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Porta</h1>
              <p className="text-slate-400">Document Storage</p>
            </div>
          </div>
          <div className="flex gap-4">
            <label className="px-4 py-2 bg-gradient-to-r from-slate-500 to-gray-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer">
              <Upload className="w-5 h-5" />
              Upload
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {folders.map((folder) => (
            <GlassCard key={folder} className="cursor-pointer hover:scale-105 transition-transform">
              <div className="flex items-center gap-3">
                <Folder className="w-8 h-8 text-aurora-blue" />
                <div>
                  <h3 className="font-semibold text-slate-100">{folder}</h3>
                  <p className="text-sm text-slate-400">
                    {documents.filter((d) => d.name.toLowerCase().includes(folder.toLowerCase())).length} files
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="space-y-4">
          {documents.length === 0 ? (
            <GlassCard className="text-center py-12">
              <File className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400">No documents yet. Upload files to get started!</p>
            </GlassCard>
          ) : (
            documents.map((doc) => (
              <GlassCard key={doc.id}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center">
                      <File className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-100 mb-1">{doc.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>{formatFileSize(doc.size)}</span>
                        <span>•</span>
                        <span>{doc.uploadedAt.toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="text-xs px-2 py-1 bg-slate-500/20 rounded">
                          {doc.type || 'Unknown'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-aurora-blue hover:text-aurora-cyan transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      </div>
    </PageLayout>
  )
}

