import {InvoiceStatus} from './types/invoiceType.ts'

export function statusLabel(status: InvoiceStatus) {
    return status === 'paid' ? 'Paga' : 'Pendente';
  }

