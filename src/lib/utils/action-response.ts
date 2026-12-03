import { z } from 'zod';

export type FieldErrors = Record<string, string[] | undefined>;

export type ActionResult<T = void> =
  | {
      success: true;
      data: T;
      error: null;
    }
  | {
      success: false;
      data: null;
      error: string;
      fieldErrors?: FieldErrors;
    };

export function ok<T>(data: T): ActionResult<T> {
  return {
    success: true,
    data,
    error: null,
  };
}

export function fail<T = never>(
  error: string,
  fieldErrors?: FieldErrors
): ActionResult<T> {
  return fieldErrors
    ? { success: false, data: null, error, fieldErrors }
    : { success: false, data: null, error };
}

export function fromZodError<T = never>(error: z.ZodError): ActionResult<T> {
  const flattened = z.flattenError(error);
  const firstFieldMessage = Object.values(flattened.fieldErrors)
    .flat()
    .find((msg): msg is string => typeof msg === 'string' && msg.length > 0);
  const firstFormMessage = flattened.formErrors[0];
  const message =
    firstFormMessage ?? firstFieldMessage ?? 'Validation failed. Check your inputs.';

  return fail<T>(message, flattened.fieldErrors);
}
