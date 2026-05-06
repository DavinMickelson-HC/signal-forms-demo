import { validate } from '@angular/forms/signals';

/**
 * Interface defining the shape of our Address form data.
 *
 * In Signal Forms, the form model is a strongly-typed signal whose value
 * conforms to an interface like this. The `form()` function uses this type
 * to generate a type-safe FieldTree, so accessing `addressForm.street`,
 * `addressForm.city`, etc. is fully typed at compile time.
 */
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

/**
 * The set of US states this form will accept: Minnesota and the four states
 * that share a land border with Minnesota.
 *
 *   MN - Minnesota
 *   WI - Wisconsin
 *   IA - Iowa
 *   SD - South Dakota
 *   ND - North Dakota
 */
export const ALLOWED_STATES = ['MN', 'WI', 'IA', 'SD', 'ND'] as const;

/**
 * Human-readable error message used when the entered state is not in
 * `ALLOWED_STATES`. Centralized here so the validator and any UI/tests
 * can share the same wording.
 */
export const ALLOWED_STATES_MESSAGE =
  `Only the following states are accepted: ` +
  `MN (Minnesota), WI (Wisconsin), IA (Iowa), SD (South Dakota), ND (North Dakota).`;

/**
 * Custom Signal Forms validator for the `state` field of an Address.
 *
 * Usage inside a `form(model, schema)` schema function:
 *
 *   form(addressModel, (path) => {
 *     required(path.state, { message: 'State is required' });
 *     mnBorderStateValidator(path.state);
 *   });
 *
 * How it works:
 * - `validate(path, logicFn)` attaches a validator to a specific field.
 * - The `logicFn` receives a `FieldContext` whose `value()` signal returns
 *   the current field value.
 * - Returning `null` (or `undefined`) means the field is valid.
 * - Returning a `ValidationError` object marks the field invalid and
 *   surfaces the error in `field().errors()` for display in the template.
 *
 * We only flag a value as "not allowed" when it's non-empty - that way the
 * `required()` validator owns the "missing" case and we don't show two
 * errors at once for an empty field.
 *
 * @param path The schema path for the `state` field, e.g. `path.state`.
 */
export function mnBorderStateValidator(path: Parameters<typeof validate<string>>[0]): void {
  validate(path, ({ value }) => {
    const current = value().trim().toUpperCase();

    // Skip validation when empty - `required()` will handle that case.
    if (current.length === 0) {
      return null;
    }

    if ((ALLOWED_STATES as readonly string[]).includes(current)) {
      return null;
    }

    return {
      kind: 'mnBorderState',
      message: ALLOWED_STATES_MESSAGE,
    };
  });
}
