import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface AppUserDTO {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  isActive: boolean;
  lastLogin?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private currentUser: AppUserDTO | null = null;

  constructor() { }

  login(username: string, password: string): Observable<AppUserDTO> {
    // Mock login implementation
    const mockUser: AppUserDTO = {
      id: '1',
      username: username,
      email: `${username}@example.com`,
      firstName: 'John',
      lastName: 'Doe',
      roles: ['user'],
      isActive: true,
      lastLogin: new Date()
    };
    
    this.currentUser = mockUser;
    return of(mockUser);
  }

  logout(): Observable<boolean> {
    this.currentUser = null;
    return of(true);
  }

  getCurrentUser(): AppUserDTO | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  hasRole(role: string): boolean {
    return this.currentUser?.roles.includes(role) || false;
  }

  getToken(): string | null {
    // Mock token implementation
    return this.currentUser ? 'mock-jwt-token' : null;
  }
}
