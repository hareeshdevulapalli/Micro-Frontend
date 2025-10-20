import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Collaborator {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending';
}

@Component({
  selector: 'app-nfs-collaborator',
  standalone: true,
  templateUrl: './nfs-collaborator.component.html',
  styleUrls: ['./nfs-collaborator.component.scss'],
  imports: [CommonModule]
})
export class NfsCollaboratorComponent {
  @Input() collaborator!: Collaborator;
  @Output() edit = new EventEmitter<Collaborator>();
  @Output() remove = new EventEmitter<string>();

  onEdit(): void {
    this.edit.emit(this.collaborator);
  }

  onRemove(): void {
    this.remove.emit(this.collaborator.id);
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getAvatarColor(name: string): string {
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  }
}