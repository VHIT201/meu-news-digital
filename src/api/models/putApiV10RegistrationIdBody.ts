/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import type { PutApiV10RegistrationIdBodyStatus } from './putApiV10RegistrationIdBodyStatus';

export type PutApiV10RegistrationIdBody = {
  status?: PutApiV10RegistrationIdBodyStatus;
  /**
   * @maxLength 5000
   * @nullable
   */
  admin_notes?: string | null;
};
