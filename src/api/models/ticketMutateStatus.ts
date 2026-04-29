/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export type TicketMutateStatus = typeof TicketMutateStatus[keyof typeof TicketMutateStatus];


// eslint-disable-next-line @typescript-eslint/no-redeclare
export const TicketMutateStatus = {
  New: 'New',
  Processing: 'Processing',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
} as const;
