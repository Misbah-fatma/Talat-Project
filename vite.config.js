import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// In `npm run dev`, /api/send-lead runs the real email script (server/lead.mjs) with settings from .env.
const leadApi = env => ({
  name: 'lead-api',
  configureServer(server) {
    server.middlewares.use('/api/send-lead', async (req, res) => {
      const { handleLead } = await server.ssrLoadModule('/server/lead.mjs')
      const chunks = []; for await (const c of req) chunks.push(c)
      const r = await handleLead(new Request('http://localhost/api/send-lead', { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) }), { ...process.env, ...env })
      res.statusCode = r.status; res.setHeader('Content-Type', 'application/json'); res.end(await r.text())
    })
  },
})

export default defineConfig(({ mode }) => ({ plugins: [react(), leadApi(loadEnv(mode, process.cwd(), ''))] }))
