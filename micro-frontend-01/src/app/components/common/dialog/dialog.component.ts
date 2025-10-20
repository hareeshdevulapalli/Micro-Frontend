import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; // Commented out due to Material version issues

export interface DialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error' | 'success';
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dialog-container">
      <h2 class="dialog-title">{{ data.title }}</h2>
      <div class="dialog-content">
        <p>{{ data.message }}</p>
      </div>
      <div class="dialog-actions">
        <button class="btn btn-secondary" (click)="onCancel()">
          {{ data.cancelText || 'Cancel' }}
        </button>
        <button class="btn btn-primary" (click)="onConfirm()">
          {{ data.confirmText || 'OK' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dialog-container {
      min-width: 300px;
    }
    
    h2 {
      margin: 0 0 16px 0;
    }
    
    p {
      margin: 0 0 16px 0;
    }
    
    .dialog-actions {
      margin: 16px 0 0 0;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }
    
    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .btn-secondary {
      background: #6c757d;
      color: white;
    }
    
    .btn-primary {
      background: #007bff;
      color: white;
    }
  `]
})
export class DialogComponent {
  @Input() data: DialogData = { title: '', message: '' };
  @Output() closed = new EventEmitter<boolean>();

  onCancel(): void {
    this.closed.emit(false);
  }

  onConfirm(): void {
    this.closed.emit(true);
  }
}
