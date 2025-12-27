import { useState, useRef } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Mic, Square, Play, Trash2 } from 'lucide-react'

interface VoiceMemo {
  id: string
  timestamp: Date
  transcription: string
  audioUrl?: string
}

export default function Vox() {
  const [isRecording, setIsRecording] = useState(false)
  const [memos, setMemos] = useState<VoiceMemo[]>([])
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        const audioUrl = URL.createObjectURL(audioBlob)
        
        // Simulate transcription (replace with actual Lovable edge function)
        const transcription = 'Transcription placeholder - connect to transcribe-audio edge function'
        
        const newMemo: VoiceMemo = {
          id: Date.now().toString(),
          timestamp: new Date(),
          transcription,
          audioUrl,
        }
        
        setMemos((prev) => [newMemo, ...prev])
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
      setIsRecording(false)
    }
  }

  const deleteMemo = (id: string) => {
    setMemos((prev) => prev.filter((memo) => memo.id !== id))
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Vox</h1>
              <p className="text-slate-400">Voice Memos</p>
            </div>
          </div>
          <NavLink to="/omnia">Back to Dashboard</NavLink>
        </div>

        <GlassCard className="mb-6">
          <div className="flex items-center justify-center gap-4">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <Mic className="w-8 h-8" />
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center text-white hover:scale-110 transition-transform animate-pulse"
              >
                <Square className="w-8 h-8" />
              </button>
            )}
            <div>
              <p className="text-lg font-semibold text-slate-200">
                {isRecording ? 'Recording...' : 'Tap to record'}
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-4">
          {memos.length === 0 ? (
            <GlassCard className="text-center py-12">
              <p className="text-slate-400">No voice memos yet. Start recording to create one!</p>
            </GlassCard>
          ) : (
            memos.map((memo) => (
              <GlassCard key={memo.id}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm text-slate-400 mb-2">
                      {memo.timestamp.toLocaleString()}
                    </p>
                    <p className="text-slate-200 mb-4">{memo.transcription}</p>
                    {memo.audioUrl && (
                      <audio controls src={memo.audioUrl} className="w-full" />
                    )}
                  </div>
                  <button
                    onClick={() => deleteMemo(memo.id)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      </div>
    </PageLayout>
  )
}

