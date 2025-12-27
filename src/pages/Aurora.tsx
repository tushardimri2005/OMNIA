import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'

const quotes = [
  "The future belongs to those who believe in the beauty of their dreams.",
  "In the middle of difficulty lies opportunity.",
  "The only way to do great work is to love what you do.",
  "Life is what happens to you while you're busy making other plans.",
  "The journey of a thousand miles begins with one step.",
]

export default function Aurora() {
  const navigate = useNavigate()
  const quote = quotes[Math.floor(Math.random() * quotes.length)]

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/omnia', { replace: true })
    }, 5000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <PageLayout>
      <div className="flex items-center justify-center min-h-screen p-8">
        <GlassCard className="max-w-2xl text-center animate-fade-in">
          <h1 className="text-6xl font-display font-bold mb-8 aurora-text">
            OMNIA
          </h1>
          <p className="text-2xl font-serif italic text-slate-300 mb-4 animate-fade-in-up">
            "{quote}"
          </p>
          <p className="text-sm text-slate-400 mt-8">
            Redirecting to your dashboard...
          </p>
        </GlassCard>
      </div>
    </PageLayout>
  )
}

