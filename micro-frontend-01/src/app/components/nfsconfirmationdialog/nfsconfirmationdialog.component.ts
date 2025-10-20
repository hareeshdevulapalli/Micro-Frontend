import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; // Commented out due to Material version issues

export interface ConfirmationData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'warning' | 'danger' | 'info';
}

@Component({
  selector: 'app-nfsconfirmationdialog',
  standalone: true,
  templateUrl: './nfsconfirmationdialog.component.html',
  styleUrls: ['./nfsconfirmationdialog.component.scss'],
  imports: [CommonModule]
})
export class NfsconfirmationdialogComponent {
  @Input() data: ConfirmationData = { title: '', message: '' };
  @Output() closed = new EventEmitter<boolean>();

  onCancel(): void {
    this.closed.emit(false);
  }

  onConfirm(): void {
    this.closed.emit(true);
  }

  getConfirmButtonColor(): string {
    switch (this.data.type) {
      case 'danger':
        return 'warn';
      case 'warning':
        return 'accent';
      default:
        return 'primary';
    }
  }

  getIconClass(): string {
    switch (this.data.type) {
      case 'danger':
        return 'icon-danger';
      case 'warning':
        return 'icon-warning';
      default:
        return 'icon-info';
    }
  }
}
