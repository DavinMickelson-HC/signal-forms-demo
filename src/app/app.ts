import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { TemplateDrivenForm } from './template-driven-form/template-driven-form';
import { ReactiveForm } from './reactive-form/reactive-form';
import { SignalForm } from './signal-form/signal-form';

/**
 * Identifier for which form is currently visible. Using a string-literal
 * union (instead of a plain `string`) keeps the template type-safe.
 */
export type FormKind = 'template' | 'reactive' | 'signal';

@Component({
  selector: 'app-root',
  imports: [TemplateDrivenForm, ReactiveForm, SignalForm],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('signal-forms-demo');

  /**
   * The currently selected form. Defaults to the first option ('template')
   * so the page always shows one form on load.
   */
  protected readonly selectedForm = signal<FormKind>('template');

  /** Switch which form is displayed. Called from the header buttons. */
  protected selectForm(kind: FormKind): void {
    this.selectedForm.set(kind);
  }
}
