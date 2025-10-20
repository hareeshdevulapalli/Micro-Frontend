import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';

export interface MemberAdditionalInfo {
  id: string;
  memberId: string;
  department: string;
  phoneNumber: string;
  location: string;
  notes: string;
  emergencyContact: string;
  skills: string[];
  certifications: string[];
}

@Component({
  selector: 'app-nfs-members-additional-info',
  standalone: true,
  templateUrl: './nfs-members-additional-info.component.html',
  styleUrls: ['./nfs-members-additional-info.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, FormsModule]
})
export class NfsMembersAdditionalInfoComponent implements OnInit, OnChanges {
  @Input() memberInfo: MemberAdditionalInfo | null = null;
  @Input() isEditMode: boolean = false;
  @Output() infoSaved = new EventEmitter<MemberAdditionalInfo>();
  @Output() cancelled = new EventEmitter<void>();

  infoForm = new FormGroup({
    department: new FormControl('', [Validators.required, Validators.minLength(2)]),
    phoneNumber: new FormControl('', [Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]),
    location: new FormControl('', [Validators.required]),
    notes: new FormControl(''),
    emergencyContact: new FormControl('', [Validators.required, Validators.minLength(2)])
  });

  skills: string[] = [];
  certifications: string[] = [];
  newSkill: string = '';
  newCertification: string = '';

  ngOnInit(): void {
    this.initializeForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['memberInfo'] && changes['memberInfo'].currentValue) {
      this.initializeForm();
    }
  }

  private initializeForm(): void {
    if (this.memberInfo) {
      this.infoForm.patchValue({
        department: this.memberInfo.department,
        phoneNumber: this.memberInfo.phoneNumber,
        location: this.memberInfo.location,
        notes: this.memberInfo.notes,
        emergencyContact: this.memberInfo.emergencyContact
      });
      this.skills = [...this.memberInfo.skills];
      this.certifications = [...this.memberInfo.certifications];
    } else {
      this.infoForm.reset();
      this.skills = [];
      this.certifications = [];
    }
  }

  addSkill(): void {
    if (this.newSkill.trim() && !this.skills.includes(this.newSkill.trim())) {
      this.skills.push(this.newSkill.trim());
      this.newSkill = '';
    }
  }

  addSkillOnEnter(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addSkill();
    }
  }

  removeSkill(index: number): void {
    this.skills.splice(index, 1);
  }

  addCertification(): void {
    if (this.newCertification.trim() && !this.certifications.includes(this.newCertification.trim())) {
      this.certifications.push(this.newCertification.trim());
      this.newCertification = '';
    }
  }

  addCertificationOnEnter(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addCertification();
    }
  }

  removeCertification(index: number): void {
    this.certifications.splice(index, 1);
  }

  onSave(): void {
    if (this.infoForm.valid) {
      const info: MemberAdditionalInfo = {
        id: this.memberInfo?.id || Date.now().toString(),
        memberId: this.memberInfo?.memberId || '',
        ...this.infoForm.value as any,
        skills: [...this.skills],
        certifications: [...this.certifications]
      };
      this.infoSaved.emit(info);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.infoForm.controls).forEach(key => {
      const control = this.infoForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.infoForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} must be at least 2 characters long`;
      }
      if (field.errors['pattern']) {
        return 'Please enter a valid phone number';
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      'department': 'Department',
      'phoneNumber': 'Phone Number',
      'location': 'Location',
      'emergencyContact': 'Emergency Contact'
    };
    return labels[fieldName] || fieldName;
  }

  isFormValid(): boolean {
    return this.infoForm.valid && this.skills.length > 0;
  }
}