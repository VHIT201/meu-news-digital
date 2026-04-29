/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export type DynamicFormStatus = typeof DynamicFormStatus[keyof typeof DynamicFormStatus];


// eslint-disable-next-line @typescript-eslint/no-redeclare
export const DynamicFormStatus = {
  active: 'active',
  inactive: 'inactive',
} as const;
