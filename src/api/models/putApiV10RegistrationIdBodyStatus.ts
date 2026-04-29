/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export type PutApiV10RegistrationIdBodyStatus = typeof PutApiV10RegistrationIdBodyStatus[keyof typeof PutApiV10RegistrationIdBodyStatus];


// eslint-disable-next-line @typescript-eslint/no-redeclare
export const PutApiV10RegistrationIdBodyStatus = {
  pending: 'pending',
  reviewing: 'reviewing',
  approved: 'approved',
  rejected: 'rejected',
  waitlisted: 'waitlisted',
} as const;
