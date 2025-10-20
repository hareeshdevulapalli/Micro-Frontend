import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; // Commented out due to Material version issues
import { NfsconfirmationdialogComponent, ConfirmationData } from './nfsconfirmationdialog.component';

describe('NfsconfirmationdialogComponent', () => {
  let component: NfsconfirmationdialogComponent;
  let fixture: ComponentFixture<NfsconfirmationdialogComponent>;
  const mockData: ConfirmationData = {
    title: 'Test Confirmation',
    message: 'Are you sure you want to proceed?',
    confirmText: 'Yes, Proceed',
    cancelText: 'Cancel',
    type: 'info'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NfsconfirmationdialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NfsconfirmationdialogComponent);
    component = fixture.componentInstance;
    component.data = mockData;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title from injected data', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Test Confirmation');
  });

  it('should display message from injected data', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Are you sure you want to proceed?');
  });

  it('should display custom confirm text when provided', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Yes, Proceed');
  });

  it('should display custom cancel text when provided', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Cancel');
  });

  it('should use default confirm text when not provided', () => {
    component.data = { title: 'Test', message: 'Test message' };
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Confirm');
  });

  it('should use default cancel text when not provided', () => {
    component.data = { title: 'Test', message: 'Test message' };
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Cancel');
  });

  it('should emit false when onCancel is called', () => {
    spyOn(component.closed, 'emit');
    component.onCancel();
    expect(component.closed.emit).toHaveBeenCalledWith(false);
  });

  it('should emit true when onConfirm is called', () => {
    spyOn(component.closed, 'emit');
    component.onConfirm();
    expect(component.closed.emit).toHaveBeenCalledWith(true);
  });

  it('should return correct button color for info type', () => {
    component.data.type = 'info';
    expect(component.getConfirmButtonColor()).toBe('primary');
  });

  it('should return correct button color for warning type', () => {
    component.data.type = 'warning';
    expect(component.getConfirmButtonColor()).toBe('accent');
  });

  it('should return correct button color for danger type', () => {
    component.data.type = 'danger';
    expect(component.getConfirmButtonColor()).toBe('warn');
  });

  it('should return correct icon class for info type', () => {
    component.data.type = 'info';
    expect(component.getIconClass()).toBe('icon-info');
  });

  it('should return correct icon class for warning type', () => {
    component.data.type = 'warning';
    expect(component.getIconClass()).toBe('icon-warning');
  });

  it('should return correct icon class for danger type', () => {
    component.data.type = 'danger';
    expect(component.getIconClass()).toBe('icon-danger');
  });

  it('should display warning message when type is warning', () => {
    component.data.type = 'warning';
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('This action cannot be undone');
  });

  it('should display danger message when type is danger', () => {
    component.data.type = 'danger';
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('This action will permanently delete the item');
  });

  it('should not display additional info when type is info', () => {
    component.data.type = 'info';
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).not.toContain('This action cannot be undone');
    expect(compiled.textContent).not.toContain('This action will permanently delete the item');
  });

  it('should handle undefined type gracefully', () => {
    component.data.type = undefined;
    expect(component.getConfirmButtonColor()).toBe('primary');
    expect(component.getIconClass()).toBe('icon-info');
  });
});
