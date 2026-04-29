/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { DynamicFormDataCreateData } from './dynamicFormDataCreateData';

export interface DynamicFormDataCreate {
  dynamic_form_id: string;
  data: DynamicFormDataCreateData;
  status?: string;
}
