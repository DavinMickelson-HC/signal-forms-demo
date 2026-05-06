import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * Template-Driven Form Component
 *
 * This component demonstrates a TEMPLATE-DRIVEN FORM approach.
 *
 * Key characteristics:
 * - Form logic and validation rules are defined in the HTML template
 * - Uses ngModel for two-way data binding
 * - Uses directives like required, minlength for validation
 * - Simple to set up for basic forms
 * - Less testable than Reactive Forms
 * - Logic mixed between template and component
 *
 * Use when:
 * - Building simple forms with minimal validation
 * - Need quick prototyping
 * - Form requirements are straightforward and unlikely to change
 */
@Component({
  selector: 'app-template-driven-form',
  templateUrl: './template-driven-form.html',
  styleUrl: './template-driven-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class TemplateDrivenForm {
  // Address object for two-way binding with ngModel
  address = {
    street: '',
    city: '',
    state: '',
    zipCode: '',
  };

  // Stores the submitted form data to display confirmation
  submittedData: typeof this.address | null = null;

  /**
   * Handle form submission
   * In template-driven forms, validation is handled by Angular directives
   * The form will not submit if any validation fails
   */
  onSubmit(formData: typeof this.address) {
    this.submittedData = { ...formData };
    console.log('Address submitted:', formData);
  }
}
