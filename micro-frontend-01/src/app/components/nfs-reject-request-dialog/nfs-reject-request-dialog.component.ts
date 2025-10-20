import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; // Commented out due to Material version issues

export interface RejectRequestData {
  requestId: string;
  requestTitle: string;
}

@Component({
  selector: 'app-nfs-reject-request-dialog',
  standalone: true,
  templateUrl: './nfs-reject-request-dialog.component.html',
  styleUrls: ['./nfs-reject-request-dialog.component.scss'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class NfsRejectRequestDialogComponent {
  @Input() data: RejectRequestData = { requestId: '', requestTitle: '' };
  @Output() closed = new EventEmitter<any>();

  rejectForm = new FormGroup({
    reason: new FormControl('', [Validators.required, Validators.minLength(10)])
  });

  onCancel(): void {
    this.closed.emit({ rejected: false });
  }

  onReject(): void {
    if (this.rejectForm.valid) {
      this.closed.emit({
        rejected: true,
        reason: this.rejectForm.value.reason
      });
    }
  }
}
