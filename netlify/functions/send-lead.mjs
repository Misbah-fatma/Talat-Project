// Netlify connector for the form email script (logic lives in server/lead.mjs).
import { handleLead } from '../../server/lead.mjs'

export default req => handleLead(req)
export const config = { path: '/api/send-lead' }
