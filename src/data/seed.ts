import type { WorkspaceState } from '../lib/types'

export const seedWorkspace: WorkspaceState = {
  customers: [],
  vehicles: [],
  services: [],
  invoices: [],
  quotes: [],
  expenses: [],
  integrations: [
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      status: 'ready',
      description: 'Crea eventi in Google Calendar direttamente dai servizi.',
    },
    {
      id: 'apple-calendar',
      name: 'Apple Calendar',
      status: 'ready',
      description: 'Esporta i servizi in formato ICS per Apple Calendar e altri calendari.',
    },
    {
      id: 'invoicing',
      name: 'Fatturazione elettronica',
      status: 'attention',
      description: 'Collegamento a Fatture in Cloud per l\'invio delle fatture.',
    },
    {
      id: 'payments',
      name: 'Pagamenti',
      status: 'ready',
      description: 'Richieste di pagamento pronte da copiare e inviare al cliente.',
    },
  ],
  settings: {
    businessName: 'NCC CRM',
    operatorName: '',
    phone: '',
    email: '',
    vatNumber: '',
    address: '',
    defaultVatRate: 22,
  },
  updatedAt: new Date().toISOString(),
}
