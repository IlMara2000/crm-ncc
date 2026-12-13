import handler from '../../../api/invoicing/create-invoice.js'
import { adapt } from '../../../functions/_lib/vercel-adapter.js'

export const onRequest = adapt(handler)
