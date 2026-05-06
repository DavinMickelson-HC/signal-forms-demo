import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { form, FormField, required, minLength, pattern, submit } from '@angular/forms/signals';
import { Address, mnBorderStateValidator } from './address.model';

/**
 * Signal Form Component
 *
 * This component demonstrates SIGNAL FORMS - the new forms API in Angular 22.
 *
 * IMPORTANT: Signal Forms are currently experimental in Angular. The API
 * may change in future releases.
 *
 * Key characteristics (vs. Reactive Forms):
 * - The form model is a plain `signal<T>()` holding your typed data shape
 * - `form(model, schema)` creates a strongly-typed FieldTree that mirrors
 *   the shape of your model (no FormGroup / FormControl boilerplate)
 * - Field state is read by *calling* the field as a function:
 *     addressForm.street()            -> FieldState
 *     addressForm.street().value()    -> current value (signal)
 *     addressForm.street().valid()    -> validity (signal)
 *     addressForm.street().touched()  -> interaction state (signal)
 *     addressForm.street().errors()   -> error array (signal)
 * - Validation is declared in a schema function using validator helpers
 *   like `required()`, `minLength()`, `pattern()` applied to a fieldPath
 * - Inputs are bound with the `[control]` directive (two-way binding,
 *   no `formControlName` strings)
 * - Submission uses the `submit()` helper, which only invokes the callback
 *   when the form is valid
 *
 * Use Signal Forms when:
 * - You're building Angular 22+ applications
 * - You want type-safe forms driven directly off an interface
 * - You want forms that integrate naturally with `computed()` / `effect()`
 * - You want fine-grained, signal-based reactivity instead of Observables
 */
@Component({
  selector: 'app-signal-form',
  templateUrl: './signal-form.html',
  styleUrl: './signal-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // `FormField` is the directive that binds an <input> to a signal form field.
  imports: [FormField],
})
export class SignalForm {
  // 1. Create the form *model* as a signal of our typed Address interface.
  //    This signal is the single source of truth for the form's data.
  readonly addressModel = signal<Address>({
    street: '',
    city: '',
    state: '',
    zipCode: '',
  });

  // 2. Create the FieldTree from the model and a schema function.
  //    The schema receives a `path` argument that mirrors the model's shape
  //    and is used to attach validators to specific fields.
  readonly addressForm = form(this.addressModel, (path) => {
    // Street: required, at least 5 characters
    required(path.street, { message: 'Street address is required' });
    minLength(path.street, 5, {
      message: 'Street address must be at least 5 characters',
    });

    // City: required, at least 2 characters
    required(path.city, { message: 'City is required' });
    minLength(path.city, 2, { message: 'City must be at least 2 characters' });

    // State: required, must be a 2-letter uppercase code, AND must be
    // Minnesota or one of its bordering states (see `mnBorderStateValidator`
    // in `address.model.ts`). The pattern check runs first as a cheap
    // format guard; the custom validator then enforces the allow-list.
    required(path.state, { message: 'State is required' });
    pattern(path.state, /^[A-Z]{2}$/, {
      message: 'State must be a 2-letter code (e.g., MN)',
    });
    mnBorderStateValidator(path.state);

    // Zip code: required, must match 12345 or 12345-6789
    required(path.zipCode, { message: 'Zip code is required' });
    pattern(path.zipCode, /^\d{5}(-\d{4})?$/, {
      message: 'Zip code must be in format 12345 or 12345-6789',
    });
  });

  // Signal that stores the most recently submitted address (or null).
  // Because it's a signal, the template re-renders automatically.
  readonly submittedData = signal<Address | null>(null);

  // Signal counter showing how many successful submits have occurred.
  readonly submissionCount = signal(0);

  /**
   * Handle form submission using the Signal Forms `submit()` helper.
   *
   * `submit()` will:
   *   - Mark all fields as touched (so errors become visible)
   *   - Only invoke the async callback if the form is valid
   *   - Manage the form's submitting state automatically
   */
  onSubmit(event: Event) {
    event.preventDefault();

    submit(this.addressForm, async () => {
      // Read the current value from the model signal
      const value = this.addressModel();

      // Update reactive UI state via signals
      this.submittedData.set({ ...value });
      this.submissionCount.update((n) => n + 1);

      console.log('Address submitted:', value);
    });
  }
}
