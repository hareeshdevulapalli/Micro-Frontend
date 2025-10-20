import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; // Commented out due to Material version issues
import { NfsRejectRequestDialogComponent, RejectRequestData } from './nfs-reject-request-dialog.component';

describe('NfsRejectRequestDialogComponent', () => {
  let component: NfsRejectRequestDialogComponent;
  let fixture: ComponentFixture<NfsRejectRequestDialogComponent>;
  const mockData: RejectRequestData = {
    requestId: '123',
    requestTitle: 'Test Request'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NfsRejectRequestDialogComponent],
      imports: [ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NfsRejectRequestDialogComponent);
    component = fixture.componentInstance;
    component.data = mockData;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form', () => {
    expect(component.rejectForm.get('reason')?.value).toBe('');
  });

  it('should have required validator on reason field', () => {
    const reasonControl = component.rejectForm.get('reason');
    expect(reasonControl?.hasError('required')).toBeTruthy();
  });

  it('should validate minimum length for reason', () => {
    const reasonControl = component.rejectForm.get('reason');
    
    reasonControl?.setValue('short');
    expect(reasonControl?.hasError('minlength')).toBeTruthy();
    
    reasonControl?.setValue('This is a valid reason that meets the minimum length requirement');
    expect(reasonControl?.hasError('minlength')).toBeFalsy();
  });

  it('should call dialogRef.close() when onCancel is called', () => {
    component.onCancel();
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  it('should call dialogRef.close() with rejection data when onReject is called with valid form', () => {
    component.rejectForm.patchValue({
      reason: 'This is a valid reason for rejection'
    });
    
    component.onReject();
    
    expect(mockDialogRef.close).toHaveBeenCalledWith({
      rejected: true,
      reason: 'This is a valid reason for rejection'
    });
  });

  it('should not call dialogRef.close() when onReject is called with invalid form', () => {
    component.rejectForm.patchValue({
      reason: 'short'
    });
    
    component.onReject();
    
    expect(mockDialogRef.close).not.toHaveBeenCalled();
  });

  it('should display request title from injected data', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Test Request');
  });

  it('should have form invalid by default', () => {
    expect(component.rejectForm.valid).toBeFalsy();
  });

  it('should have form valid when reason is provided with sufficient length', () => {
    component.rejectForm.patchValue({
      reason: 'This is a valid reason for rejection'
    });
    
    expect(component.rejectForm.valid).toBeTruthy();
  });

  it('should disable reject button when form is invalid', () => {
    const compiled = fixture.nativeElement;
    const rejectButton = compiled.querySelector('button[type="button"]:last-child');
    expect(rejectButton.disabled).toBeTruthy();
  });

  it('should enable reject button when form is valid', () => {
    component.rejectForm.patchValue({
      reason: 'This is a valid reason for rejection'
    });
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    const rejectButton = compiled.querySelector('button[type="button"]:last-child');
    expect(rejectButton.disabled).toBeFalsy();
  });
});
