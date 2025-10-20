import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface NewCollaborator {
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-nfs-add-collaborator',
  standalone: true,
  templateUrl: './nfs-add-collaborator.component.html',
  styleUrls: ['./nfs-add-collaborator.component.scss'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class NfsAddCollaboratorComponent implements OnInit {
  @Output() collaboratorAdded = new EventEmitter<NewCollaborator>();
  @Output() cancelled = new EventEmitter<void>();

  collaboratorForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    role: new FormControl('', [Validators.required])
  });

  roles = [
    { value: 'viewer', label: 'Viewer' },
    { value: 'editor', label: 'Editor' },
    { value: 'admin', label: 'Admin' },
    { value: 'owner', label: 'Owner' }
  ];

  ngOnInit(): void {
    // Initialize form if needed
  }

  onSubmit(): void {
    if (this.collaboratorForm.valid) {
      const collaborator: NewCollaborator = {
        name: this.collaboratorForm.value.name!,
        email: this.collaboratorForm.value.email!,
        role: this.collaboratorForm.value.role!
      };
      this.collaboratorAdded.emit(collaborator);
      this.collaboratorForm.reset();
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.collaboratorForm.reset();
    this.cancelled.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.collaboratorForm.controls).forEach(key => {
      const control = this.collaboratorForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.collaboratorForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} must be at least 2 characters long`;
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      'name': 'Name',
      'email': 'Email',
      'role': 'Role'
    };
    return labels[fieldName] || fieldName;
  }
}