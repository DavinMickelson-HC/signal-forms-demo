import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateDrivenForm } from './template-driven-form';

describe('TemplateDrivenForm', () => {
  let component: TemplateDrivenForm;
  let fixture: ComponentFixture<TemplateDrivenForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateDrivenForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateDrivenForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty address', () => {
    expect(component.address.street).toBe('');
    expect(component.address.city).toBe('');
    expect(component.address.state).toBe('');
    expect(component.address.zipCode).toBe('');
  });

  it('should set submittedData when onSubmit is called', () => {
    const testAddress = {
      street: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701',
    };

    component.onSubmit(testAddress);

    expect(component.submittedData).toEqual(testAddress);
  });
});
