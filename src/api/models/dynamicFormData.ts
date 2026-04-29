/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { DynamicFormDataData } from './dynamicFormDataData';

export interface DynamicFormData {
  id?: string;
  dynamic_form_id?: string;
  data?: DynamicFormDataData;
  status?: string;
  created_at?: string;
  /** @nullable */
  created_by?: string | null;
  updated_at?: string;
  /** @nullable */
  updated_by?: string | null;
}
