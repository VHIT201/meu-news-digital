/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { DynamicFormUpdateForm } from './dynamicFormUpdateForm';
import type { DynamicFormUpdateStatus } from './dynamicFormUpdateStatus';

export interface DynamicFormUpdate {
  code?: string;
  name?: string;
  form?: DynamicFormUpdateForm;
  status?: DynamicFormUpdateStatus;
}
