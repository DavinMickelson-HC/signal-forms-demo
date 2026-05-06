import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveForm } from './reactive-form';

describe('ReactiveForm', () => {
  let component: ReactiveForm;
  let fixture: ComponentFixture<ReactiveForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.addressForm.get('street')?.value).toBe('');
    expect(component.addressForm.get('city')?.value).toBe('');
    expect(component.addressForm.get('state')?.value).toBe('');
    expect(component.addressForm.get('zipCode')?.value).toBe('');
  });

  it('should have invalid form when empty', () => {
    expect(component.addressForm.valid).toBeFalsy();
  });

  it('should set submittedData when form is valid', () => {
    component.addressForm.patchValue({
      street: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
    });

    component.onSubmit();

    expect(component.submittedData).toBeTruthy();
    expect(component.submittedData?.street).toBe('123 Main St');
  });
});
