import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

export interface AdditionalMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
}

@Component({
  selector: 'app-nfs-additional-members',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="additional-members">
      <h3>Additional Members</h3>
      <form [formGroup]="memberForm" (ngSubmit)="onAddMember()">
        <div class="form-row">
          <input 
            type="text" 
            formControlName="name" 
            placeholder="Member Name"
            class="form-control">
          <input 
            type="email" 
            formControlName="email" 
            placeholder="Email"
            class="form-control">
          <select formControlName="role" class="form-control">
            <option value="">Select Role</option>
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" class="btn btn-primary">Add Member</button>
        </div>
      </form>
      
      <div class="members-list" *ngIf="members.length > 0">
        <div class="member-item" *ngFor="let member of members; trackBy: trackByMemberId">
          <span class="member-info">
            {{ member.name }} ({{ member.email }}) - {{ member.role }}
          </span>
          <button 
            type="button" 
            class="btn btn-sm btn-danger"
            (click)="onRemoveMember(member.id)">
            Remove
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .additional-members {
      margin: 16px 0;
    }
    
    .form-row {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    
    .form-control {
      flex: 1;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    
    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .btn-primary {
      background: #007bff;
      color: white;
    }
    
    .btn-danger {
      background: #dc3545;
      color: white;
    }
    
    .btn-sm {
      padding: 4px 8px;
      font-size: 12px;
    }
    
    .members-list {
      border: 1px solid #eee;
      border-radius: 4px;
      padding: 8px;
    }
    
    .member-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px;
      border-bottom: 1px solid #f0f0f0;
    }
    
    .member-item:last-child {
      border-bottom: none;
    }
  `]
})
export class NfsAdditionalMembersComponent {
  @Input() members: AdditionalMember[] = [];
  @Output() memberAdded = new EventEmitter<AdditionalMember>();
  @Output() memberRemoved = new EventEmitter<string>();

  memberForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    role: new FormControl('')
  });

  onAddMember(): void {
    if (this.memberForm.valid) {
      const newMember: AdditionalMember = {
        id: Date.now().toString(),
        ...this.memberForm.value as any
      };
      this.memberAdded.emit(newMember);
      this.memberForm.reset();
    }
  }

  onRemoveMember(memberId: string): void {
    this.memberRemoved.emit(memberId);
  }

  trackByMemberId(index: number, member: AdditionalMember): string {
    return member.id;
  }
}
