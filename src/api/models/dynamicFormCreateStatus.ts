/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

export type DynamicFormCreateStatus = typeof DynamicFormCreateStatus[keyof typeof DynamicFormCreateStatus];


// eslint-disable-next-line @typescript-eslint/no-redeclare
export const DynamicFormCreateStatus = {
  active: 'active',
  inactive: 'inactive',
} as const;
