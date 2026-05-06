import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalForm } from './signal-form';

describe('SignalForm', () => {
  let component: SignalForm;
  let fixture: ComponentFixture<SignalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the signal model with empty values', () => {
    const model = component.addressModel();
    expect(model.street).toBe('');
    expect(model.city).toBe('');
    expect(model.state).toBe('');
    expect(model.zipCode).toBe('');
  });

  it('should be invalid when empty', () => {
    expect(component.addressForm().valid()).toBeFalsy();
  });

  it('should become valid when the model has valid values', () => {
    component.addressModel.set({
      street: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
    });

    expect(component.addressForm().valid()).toBeTruthy();
  });

  it('should update submittedData and submissionCount on a valid submit', async () => {
    component.addressModel.set({
      street: '456 Oak Ave',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
    });

    // submit() runs an async callback; await a microtask to let it complete
    component.onSubmit(new Event('submit'));
    await Promise.resolve();

    expect(component.submittedData()?.city).toBe('Chicago');
    expect(component.submissionCount()).toBe(1);
  });
});
