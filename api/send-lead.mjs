// Vercel connector for the form email script (logic lives in server/lead.mjs). Served at /api/send-lead.
import { handleLead } from '../server/lead.mjs'

export const POST = req => handleLead(req)
export const GET = req => handleLead(req)
