/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { DynamicFormForm } from './dynamicFormForm';
import type { DynamicFormStatus } from './dynamicFormStatus';

export interface DynamicForm {
  id?: string;
  code?: string;
  name?: string;
  form?: DynamicFormForm;
  status?: DynamicFormStatus;
  created_at?: string;
  /** @nullable */
  created_by?: string | null;
  updated_at?: string;
  /** @nullable */
  updated_by?: string | null;
}
