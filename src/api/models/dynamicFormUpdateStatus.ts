/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export type DynamicFormUpdateStatus = typeof DynamicFormUpdateStatus[keyof typeof DynamicFormUpdateStatus];


// eslint-disable-next-line @typescript-eslint/no-redeclare
export const DynamicFormUpdateStatus = {
  active: 'active',
  inactive: 'inactive',
} as const;
