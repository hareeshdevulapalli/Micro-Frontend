import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private mockData: any[] = [];

  constructor() { }

  getData(endpoint: string): Observable<any> {
    // Mock data retrieval
    return of(this.mockData).pipe(
      delay(500),
      map(data => ({ success: true, data, message: 'Data retrieved successfully' })),
      catchError(error => throwError(() => ({ success: false, message: 'Error retrieving data', error })))
    );
  }

  postData(endpoint: string, data: any): Observable<any> {
    // Mock data creation
    const newItem = { id: Date.now().toString(), ...data };
    this.mockData.push(newItem);
    
    return of(newItem).pipe(
      delay(500),
      map(item => ({ success: true, data: item, message: 'Data created successfully' })),
      catchError(error => throwError(() => ({ success: false, message: 'Error creating data', error })))
    );
  }

  putData(endpoint: string, id: string, data: any): Observable<any> {
    // Mock data update
    const index = this.mockData.findIndex(item => item.id === id);
    if (index !== -1) {
      this.mockData[index] = { ...this.mockData[index], ...data };
      return of(this.mockData[index]).pipe(
        delay(500),
        map(item => ({ success: true, data: item, message: 'Data updated successfully' })),
        catchError(error => throwError(() => ({ success: false, message: 'Error updating data', error })))
      );
    }
    return throwError(() => ({ success: false, message: 'Item not found' }));
  }

  deleteData(endpoint: string, id: string): Observable<any> {
    // Mock data deletion
    const index = this.mockData.findIndex(item => item.id === id);
    if (index !== -1) {
      const deletedItem = this.mockData.splice(index, 1)[0];
      return of(deletedItem).pipe(
        delay(500),
        map(item => ({ success: true, data: item, message: 'Data deleted successfully' })),
        catchError(error => throwError(() => ({ success: false, message: 'Error deleting data', error })))
      );
    }
    return throwError(() => ({ success: false, message: 'Item not found' }));
  }

  searchData(query: string, filters?: any): Observable<any> {
    // Mock search functionality
    let results = this.mockData;
    
    if (query) {
      results = results.filter(item => 
        JSON.stringify(item).toLowerCase().includes(query.toLowerCase())
      );
    }

    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          results = results.filter(item => item[key] === filters[key]);
        }
      });
    }

    return of(results).pipe(
      delay(300),
      map(data => ({ success: true, data, totalCount: data.length, message: 'Search completed' })),
      catchError(error => throwError(() => ({ success: false, message: 'Error searching data', error })))
    );
  }
}