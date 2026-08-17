import { useState } from 'react'

export default function GeminiChat() {
  const [prompt, setPrompt] = useState('')
  const [responseText, setResponseText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setResponseText('')

    const trimmedPrompt = prompt.trim()
    if (!trimmedPrompt) {
      setError('Please enter a question or request for Gemini.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: trimmedPrompt })
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error?.message || data?.error || 'Gemini request failed')
      }

      setResponseText(data.text || 'Gemini returned an empty response.')
    } catch (err) {
      setError(err.message || 'Could not send request to Gemini.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="gemini-chat">
      <h2>Gemini AI Assistant</h2>
      <form onSubmit={handleSubmit} className="gemini-form">
        <label htmlFor="gemini-prompt">Ask Gemini anything</label>
        <textarea
          id="gemini-prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Type a question or ask Gemini to help polish your portfolio content..."
          rows="5"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send to Gemini'}
        </button>
      </form>

      {error && <div className="gemini-error">{error}</div>}

      {responseText && (
        <div className="gemini-response">
          <h3>Gemini response</h3>
          <p>{responseText}</p>
        </div>
      )}
    </section>
  )
}
