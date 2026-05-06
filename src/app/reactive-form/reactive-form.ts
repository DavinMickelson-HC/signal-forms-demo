import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Reactive Form Component
 *
 * This component demonstrates a REACTIVE FORM approach.
 *
 * Key characteristics:
 * - Form logic and validation rules are defined in the component code
 * - Uses FormBuilder and FormGroup for structure
 * - FormControl explicitly manages each field
 * - Highly testable - logic is in TypeScript, not template
 * - More powerful and flexible for complex forms
 * - Better for dynamic form building
 * - Explicit control over form state and behavior
 *
 * Use when:
 * - Building complex forms with advanced validation
 * - Need to dynamically add/remove fields
 * - Require complex logic and custom validators
 * - Want better testing and maintainability
 * - Need to programmatically interact with form values
 */
@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class ReactiveForm {
  // FormGroup manages all form controls
  addressForm: FormGroup;

  // Stores the submitted form data to display confirmation
  submittedData: { street: string; city: string; state: string; zipCode: string } | null = null;

  constructor(private fb: FormBuilder) {
    // Build the form with FormControls and validators
    this.addressForm = this.fb.group({
      street: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', [Validators.required, Validators.minLength(2)]],
      state: ['', [Validators.required, Validators.pattern(/^[A-Z]{2}$/)]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
    });
  }

  /**
   * Getter for street FormControl - provides cleaner access in template
   */
  get street() {
    return this.addressForm.get('street')!;
  }

  /**
   * Getter for city FormControl
   */
  get city() {
    return this.addressForm.get('city')!;
  }

  /**
   * Getter for state FormControl
   */
  get state() {
    return this.addressForm.get('state')!;
  }

  /**
   * Getter for zipCode FormControl
   */
  get zipCode() {
    return this.addressForm.get('zipCode')!;
  }

  /**
   * Handle form submission
   * All validation is defined in component, making logic easily testable
   */
  onSubmit() {
    if (this.addressForm.valid) {
      this.submittedData = this.addressForm.value;
      console.log('Address submitted:', this.submittedData);
    }
  }
}
