import handler from '../../../api/google/auth-url.js'
import { adapt } from '../../../functions/_lib/vercel-adapter.js'

export const onRequest = adapt(handler)
