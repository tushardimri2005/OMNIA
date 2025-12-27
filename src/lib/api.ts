// API configuration for Lovable Cloud backend
// Configure these endpoints when ready to use backend services

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

// AI Chat API (Lovable AI Gateway)
export async function sendChatMessage(message: string): Promise<string> {
  // TODO: Replace with actual Lovable AI Gateway endpoint
  // Example: POST to /api/ai-chat edge function
  const response = await fetch(`${API_BASE_URL}/api/ai-chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      model: 'google/gemini-2.5-flash',
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to send chat message')
  }

  const data = await response.json()
  return data.response
}

// Audio Transcription API
export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  // TODO: Replace with actual transcription endpoint
  // Example: POST to /api/transcribe-audio edge function
  const formData = new FormData()
  formData.append('audio', audioBlob, 'recording.wav')

  const response = await fetch(`${API_BASE_URL}/api/transcribe-audio`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Failed to transcribe audio')
  }

  const data = await response.json()
  return data.transcription
}

