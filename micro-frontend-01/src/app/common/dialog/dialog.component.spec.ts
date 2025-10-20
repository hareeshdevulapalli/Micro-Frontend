import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DialogComponent } from './dialog.component';

describe('DialogComponent', () => {
  let component: DialogComponent;
  let fixture: ComponentFixture<DialogComponent>;
  let mockDialogRef: MatDialogRef<DialogComponent>;
  let mockDialogData: any;

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockDialogData = {
      title: 'Test Title',
      message: 'Test Message',
      confirmText: 'Yes',
      cancelText: 'No',
      showCancel: true,
      type: 'info'
    };

    await TestBed.configureTestingModule({
      imports: [DialogComponent],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the correct title and message', () => {
    const titleElement: HTMLElement = fixture.nativeElement.querySelector('.mat-mdc-dialog-title');
    const messageElement: HTMLElement = fixture.nativeElement.querySelector('.mat-mdc-dialog-content p');
    expect(titleElement.textContent).toContain('Test Title');
    expect(messageElement.textContent).toContain('Test Message');
  });

  it('should call dialogRef.close(true) on confirm', () => {
    component.onConfirm();
    expect(mockDialogRef.close).toHaveBeenCalledWith(true);
  });

  it('should call dialogRef.close(false) on cancel', () => {
    component.onCancel();
    expect(mockDialogRef.close).toHaveBeenCalledWith(false);
  });

  it('should return correct button color for different types', () => {
    component.data.type = 'error';
    expect(component.getButtonColor()).toBe('warn');
    
    component.data.type = 'warning';
    expect(component.getButtonColor()).toBe('accent');
    
    component.data.type = 'success';
    expect(component.getButtonColor()).toBe('primary');
    
    component.data.type = 'info';
    expect(component.getButtonColor()).toBe('primary');
  });
});
