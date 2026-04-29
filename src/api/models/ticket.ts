/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { TicketStatus } from './ticketStatus';

export interface Ticket {
  id?: string;
  website?: string;
  full_name?: string;
  phone_number?: string;
  /** @nullable */
  email?: string | null;
  message?: string;
  status?: TicketStatus;
  created_at?: string;
  /** @nullable */
  created_by?: string | null;
  updated_at?: string;
  /** @nullable */
  updated_by?: string | null;
}
