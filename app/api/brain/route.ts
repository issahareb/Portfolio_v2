import { createDemoBrain } from '@/lib/public-brain'

// Older clients may still request this URL. Keep the public schema demo-only.
export const dynamic = 'force-static'
export function GET() {
  return Response.json(createDemoBrain(), { headers: { 'X-Brain-Source': 'synthetic' } })
}
