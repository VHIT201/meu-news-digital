/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { DynamicFormCreateForm } from './dynamicFormCreateForm';
import type { DynamicFormCreateStatus } from './dynamicFormCreateStatus';

export interface DynamicFormCreate {
  code: string;
  name: string;
  form?: DynamicFormCreateForm;
  status?: DynamicFormCreateStatus;
}
