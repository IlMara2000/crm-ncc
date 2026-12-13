import handler from '../../api/health.js'
import { adapt } from '../../functions/_lib/vercel-adapter.js'

export const onRequest = adapt(handler)
