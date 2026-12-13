import handler from '../../../api/google/create-event.js'
import { adapt } from '../../../functions/_lib/vercel-adapter.js'

export const onRequest = adapt(handler)
