import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NfsAddCollaboratorComponent, NewCollaborator } from './nfs-add-collaborator.component';

describe('NfsAddCollaboratorComponent', () => {
  let component: NfsAddCollaboratorComponent;
  let fixture: ComponentFixture<NfsAddCollaboratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NfsAddCollaboratorComponent, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NfsAddCollaboratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form', () => {
    expect(component.collaboratorForm.get('name')?.value).toBe('');
    expect(component.collaboratorForm.get('email')?.value).toBe('');
    expect(component.collaboratorForm.get('role')?.value).toBe('');
  });

  it('should have required validators on all fields', () => {
    const nameControl = component.collaboratorForm.get('name');
    const emailControl = component.collaboratorForm.get('email');
    const roleControl = component.collaboratorForm.get('role');

    expect(nameControl?.hasError('required')).toBeTruthy();
    expect(emailControl?.hasError('required')).toBeTruthy();
    expect(roleControl?.hasError('required')).toBeTruthy();
  });

  it('should validate email format', () => {
    const emailControl = component.collaboratorForm.get('email');
    
    emailControl?.setValue('invalid-email');
    expect(emailControl?.hasError('email')).toBeTruthy();
    
    emailControl?.setValue('valid@email.com');
    expect(emailControl?.hasError('email')).toBeFalsy();
  });

  it('should validate minimum name length', () => {
    const nameControl = component.collaboratorForm.get('name');
    
    nameControl?.setValue('A');
    expect(nameControl?.hasError('minlength')).toBeTruthy();
    
    nameControl?.setValue('John');
    expect(nameControl?.hasError('minlength')).toBeFalsy();
  });

  it('should emit collaboratorAdded when form is valid and submitted', () => {
    spyOn(component.collaboratorAdded, 'emit');
    
    component.collaboratorForm.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    });
    
    component.onSubmit();
    
    expect(component.collaboratorAdded.emit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    });
  });

  it('should not emit collaboratorAdded when form is invalid', () => {
    spyOn(component.collaboratorAdded, 'emit');
    
    component.collaboratorForm.patchValue({
      name: '',
      email: 'invalid-email',
      role: ''
    });
    
    component.onSubmit();
    
    expect(component.collaboratorAdded.emit).not.toHaveBeenCalled();
  });

  it('should emit cancelled when cancel is clicked', () => {
    spyOn(component.cancelled, 'emit');
    
    component.onCancel();
    
    expect(component.cancelled.emit).toHaveBeenCalled();
  });

  it('should reset form when cancel is clicked', () => {
    component.collaboratorForm.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    });
    
    component.onCancel();
    
    expect(component.collaboratorForm.get('name')?.value).toBe('');
    expect(component.collaboratorForm.get('email')?.value).toBe('');
    expect(component.collaboratorForm.get('role')?.value).toBe('');
  });

  it('should reset form after successful submission', () => {
    component.collaboratorForm.patchValue({
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    });
    
    component.onSubmit();
    
    expect(component.collaboratorForm.get('name')?.value).toBe('');
    expect(component.collaboratorForm.get('email')?.value).toBe('');
    expect(component.collaboratorForm.get('role')?.value).toBe('');
  });

  it('should return correct field errors', () => {
    const nameControl = component.collaboratorForm.get('name');
    nameControl?.markAsTouched();
    nameControl?.setValue('');
    
    expect(component.getFieldError('name')).toBe('Name is required');
    
    nameControl?.setValue('A');
    expect(component.getFieldError('name')).toBe('Name must be at least 2 characters long');
    
    const emailControl = component.collaboratorForm.get('email');
    emailControl?.markAsTouched();
    emailControl?.setValue('invalid-email');
    
    expect(component.getFieldError('email')).toBe('Please enter a valid email address');
  });

  it('should have all required roles', () => {
    expect(component.roles).toEqual([
      { value: 'viewer', label: 'Viewer' },
      { value: 'editor', label: 'Editor' },
      { value: 'admin', label: 'Admin' },
      { value: 'owner', label: 'Owner' }
    ]);
  });

  it('should mark all fields as touched when form is invalid on submit', () => {
    const nameControl = component.collaboratorForm.get('name');
    const emailControl = component.collaboratorForm.get('email');
    const roleControl = component.collaboratorForm.get('role');
    
    component.onSubmit();
    
    expect(nameControl?.touched).toBeTruthy();
    expect(emailControl?.touched).toBeTruthy();
    expect(roleControl?.touched).toBeTruthy();
  });
});
