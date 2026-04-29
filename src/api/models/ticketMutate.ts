/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { TicketMutateStatus } from './ticketMutateStatus';

export interface TicketMutate {
  website?: string;
  full_name?: string;
  phone_number?: string;
  /** @nullable */
  email?: string | null;
  message?: string;
  status?: TicketMutateStatus;
}
