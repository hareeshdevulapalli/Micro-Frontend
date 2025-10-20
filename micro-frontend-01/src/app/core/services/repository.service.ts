import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';

export interface RepositoryItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  path: string;
  size?: number;
  lastModified: Date;
  permissions: string;
  owner: string;
}

@Injectable({
  providedIn: 'root'
})
export class RepositoryService {
  private mockRepository: RepositoryItem[] = [
    {
      id: '1',
      name: 'documents',
      type: 'folder',
      path: '/documents',
      lastModified: new Date(),
      permissions: 'rwxr-xr-x',
      owner: 'admin'
    },
    {
      id: '2',
      name: 'readme.txt',
      type: 'file',
      path: '/documents/readme.txt',
      size: 1024,
      lastModified: new Date(),
      permissions: 'rw-r--r--',
      owner: 'admin'
    }
  ];

  constructor() { }

  getItems(path: string = '/'): Observable<RepositoryItem[]> {
    const items = this.mockRepository.filter(item => 
      item.path.startsWith(path) && 
      item.path !== path &&
      !item.path.substring(path.length + 1).includes('/')
    );

    return of(items).pipe(
      delay(300),
      map(data => data),
      catchError(error => throwError(() => ({ success: false, message: 'Error retrieving repository items', error })))
    );
  }

  createItem(item: Omit<RepositoryItem, 'id' | 'lastModified'>): Observable<RepositoryItem> {
    const newItem: RepositoryItem = {
      ...item,
      id: Date.now().toString(),
      lastModified: new Date()
    };
    
    this.mockRepository.push(newItem);
    
    return of(newItem).pipe(
      delay(500),
      map(data => data),
      catchError(error => throwError(() => ({ success: false, message: 'Error creating item', error })))
    );
  }

  updateItem(id: string, updates: Partial<RepositoryItem>): Observable<RepositoryItem> {
    const index = this.mockRepository.findIndex(item => item.id === id);
    if (index !== -1) {
      this.mockRepository[index] = { 
        ...this.mockRepository[index], 
        ...updates, 
        lastModified: new Date() 
      };
      return of(this.mockRepository[index]).pipe(
        delay(500),
        map(data => data),
        catchError(error => throwError(() => ({ success: false, message: 'Error updating item', error })))
      );
    }
    return throwError(() => ({ success: false, message: 'Item not found' }));
  }

  deleteItem(id: string): Observable<boolean> {
    const index = this.mockRepository.findIndex(item => item.id === id);
    if (index !== -1) {
      this.mockRepository.splice(index, 1);
      return of(true).pipe(
        delay(500),
        map(data => data),
        catchError(error => throwError(() => ({ success: false, message: 'Error deleting item', error })))
      );
    }
    return throwError(() => ({ success: false, message: 'Item not found' }));
  }

  searchItems(query: string, path: string = '/'): Observable<RepositoryItem[]> {
    const items = this.mockRepository.filter(item => 
      item.path.startsWith(path) &&
      item.name.toLowerCase().includes(query.toLowerCase())
    );

    return of(items).pipe(
      delay(300),
      map(data => data),
      catchError(error => throwError(() => ({ success: false, message: 'Error searching items', error })))
    );
  }

  getItemById(id: string): Observable<RepositoryItem | null> {
    const item = this.mockRepository.find(item => item.id === id);
    return of(item || null).pipe(
      delay(200),
      map(data => data),
      catchError(error => throwError(() => ({ success: false, message: 'Error retrieving item', error })))
    );
  }
}