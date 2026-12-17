import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Serves /api/chat during local Vite dev so the chatbot behaves the same
 * way it does on Vercel (GEMINI_API_KEY when set, built-in fallback otherwise).
 */
function chatApiDevMiddleware(): Plugin {
  return {
    name: 'dev-chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed.' }))
          return
        }

        let raw = ''
        req.on('data', (chunk) => {
          raw += chunk
          if (raw.length > 100_000) req.destroy()
        })
        req.on('end', async () => {
          try {
            let payload: unknown = {}
            try {
              payload = JSON.parse(raw || '{}')
            } catch {
              payload = {}
            }
            const mod = (await server.ssrLoadModule('/api/chat.ts')) as {
              handleChatRequest: (input: unknown) => Promise<{ status: number; body: unknown }>
            }
            const result = await mod.handleChatRequest(payload)
            res.statusCode = result.status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(result.body))
          } catch {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Chat request failed.' }))
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), chatApiDevMiddleware()],
})
