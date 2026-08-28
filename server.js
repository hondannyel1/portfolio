import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config()

const app = express()
const port = process.env.PORT || 5178
const clientUrl = process.env.VITE_APP_URL || 'http://localhost:5173'
const apiKey = process.env.GEMINI_API_KEY
const currentDirectory = path.dirname(fileURLToPath(import.meta.url))

if (!apiKey) {
  console.warn('Warning: GEMINI_API_KEY is not set. Create a .env file with your Gemini API key.')
}

app.use(cors({ origin: clientUrl }))
app.use(express.json())
app.use(express.static(path.join(currentDirectory, 'dist')))

app.post('/api/gemini', async (req, res) => {
  const { prompt } = req.body || {}
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Missing prompt in request body' })
  }
  if (!apiKey) {
    return res.status(500).json({ error: 'Server missing GEMINI_API_KEY' })
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: {
            text: prompt
          },
          temperature: 0.7,
          maxOutputTokens: 300
        })
      }
    )

    const data = await response.json()
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error || 'Gemini API error', details: data })
    }

    const text = data?.candidates?.[0]?.output || data?.output?.[0]?.content?.[0]?.text || ''
    return res.json({ text })
  } catch (error) {
    console.error('Gemini request failed:', error)
    return res.status(500).json({ error: 'Request failed', details: error?.message || error })
  }
})

app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next()
  }
  return res.sendFile(path.join(currentDirectory, 'dist', 'index.html'))
})

app.listen(port, () => {
  console.log(`Gemini proxy server running at http://localhost:${port}`)
})
