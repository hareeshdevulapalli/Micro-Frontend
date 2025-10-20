import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface DialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  type?: 'info' | 'warning' | 'error' | 'success';
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <div mat-dialog-content>
      <p>{{ data.message }}</p>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button *ngIf="data.showCancel" (click)="onCancel()">
        {{ data.cancelText || 'Cancel' }}
      </button>
      <button 
        mat-button 
        [color]="getButtonColor()" 
        (click)="onConfirm()">
        {{ data.confirmText || 'OK' }}
      </button>
    </div>
  `,
  styles: [`
    .mat-mdc-dialog-container {
      .mat-mdc-dialog-title {
        color: #3f51b5;
      }
      .mat-mdc-dialog-content {
        padding: 20px;
      }
      .mat-mdc-dialog-actions {
        padding: 10px 20px;
      }
    }
  `]
})
export class DialogComponent {
  constructor(
    public dialogRef: MatDialogRef<DialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }

  getButtonColor(): string {
    switch (this.data.type) {
      case 'error':
        return 'warn';
      case 'warning':
        return 'accent';
      case 'success':
        return 'primary';
      default:
        return 'primary';
    }
  }
}
