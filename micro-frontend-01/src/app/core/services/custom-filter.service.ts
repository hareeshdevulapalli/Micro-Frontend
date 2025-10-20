import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface FilterOption {
  id: string;
  label: string;
  value: any;
  type: 'text' | 'select' | 'multiselect' | 'date' | 'number' | 'boolean';
  options?: { label: string; value: any }[];
  placeholder?: string;
  required?: boolean;
}

export interface FilterConfig {
  id: string;
  name: string;
  description?: string;
  filters: FilterOption[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppliedFilter {
  filterId: string;
  value: any;
  operator?: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'between';
}

@Injectable({
  providedIn: 'root'
})
export class CustomFilterService {
  private filtersSubject = new BehaviorSubject<FilterConfig[]>([]);
  private appliedFiltersSubject = new BehaviorSubject<AppliedFilter[]>([]);

  public filters$ = this.filtersSubject.asObservable();
  public appliedFilters$ = this.appliedFiltersSubject.asObservable();

  constructor() {
    this.initializeDefaultFilters();
  }

  // Get all filter configurations
  getFilters(): Observable<FilterConfig[]> {
    return this.filters$;
  }

  // Get a specific filter configuration
  getFilter(id: string): Observable<FilterConfig | undefined> {
    return this.filters$.pipe(
      map(filters => filters.find(filter => filter.id === id))
    );
  }

  // Create a new filter configuration
  createFilter(filter: Omit<FilterConfig, 'id' | 'createdAt' | 'updatedAt'>): Observable<FilterConfig> {
    const newFilter: FilterConfig = {
      ...filter,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentFilters = this.filtersSubject.value;
    this.filtersSubject.next([...currentFilters, newFilter]);
    
    return new Observable(observer => {
      observer.next(newFilter);
      observer.complete();
    });
  }

  // Update an existing filter configuration
  updateFilter(id: string, updates: Partial<FilterConfig>): Observable<FilterConfig | null> {
    const currentFilters = this.filtersSubject.value;
    const filterIndex = currentFilters.findIndex(filter => filter.id === id);
    
    if (filterIndex === -1) {
      return new Observable(observer => {
        observer.next(null);
        observer.complete();
      });
    }

    const updatedFilter = {
      ...currentFilters[filterIndex],
      ...updates,
      updatedAt: new Date()
    };

    currentFilters[filterIndex] = updatedFilter;
    this.filtersSubject.next([...currentFilters]);

    return new Observable(observer => {
      observer.next(updatedFilter);
      observer.complete();
    });
  }

  // Delete a filter configuration
  deleteFilter(id: string): Observable<boolean> {
    const currentFilters = this.filtersSubject.value;
    const filteredFilters = currentFilters.filter(filter => filter.id !== id);
    
    if (filteredFilters.length === currentFilters.length) {
      return new Observable(observer => {
        observer.next(false);
        observer.complete();
      });
    }

    this.filtersSubject.next(filteredFilters);
    return new Observable(observer => {
      observer.next(true);
      observer.complete();
    });
  }

  // Apply a filter
  applyFilter(filterId: string, value: any, operator: AppliedFilter['operator'] = 'equals'): void {
    const currentAppliedFilters = this.appliedFiltersSubject.value;
    const existingFilterIndex = currentAppliedFilters.findIndex(filter => filter.filterId === filterId);

    const appliedFilter: AppliedFilter = {
      filterId,
      value,
      operator
    };

    if (existingFilterIndex >= 0) {
      currentAppliedFilters[existingFilterIndex] = appliedFilter;
    } else {
      currentAppliedFilters.push(appliedFilter);
    }

    this.appliedFiltersSubject.next([...currentAppliedFilters]);
  }

  // Remove a filter
  removeFilter(filterId: string): void {
    const currentAppliedFilters = this.appliedFiltersSubject.value;
    const filteredAppliedFilters = currentAppliedFilters.filter(filter => filter.filterId !== filterId);
    this.appliedFiltersSubject.next(filteredAppliedFilters);
  }

  // Clear all applied filters
  clearAllFilters(): void {
    this.appliedFiltersSubject.next([]);
  }

  // Get applied filters
  getAppliedFilters(): Observable<AppliedFilter[]> {
    return this.appliedFilters$;
  }

  // Check if a filter is applied
  isFilterApplied(filterId: string): Observable<boolean> {
    return this.appliedFilters$.pipe(
      map(filters => filters.some(filter => filter.filterId === filterId))
    );
  }

  // Get filter value
  getFilterValue(filterId: string): Observable<any> {
    return this.appliedFilters$.pipe(
      map(filters => {
        const filter = filters.find(f => f.filterId === filterId);
        return filter ? filter.value : null;
      })
    );
  }

  // Filter data based on applied filters
  filterData<T>(data: T[], filterKey: keyof T): Observable<T[]> {
    return this.appliedFilters$.pipe(
      map(appliedFilters => {
        if (appliedFilters.length === 0) return data;

        return data.filter(item => {
          return appliedFilters.every(appliedFilter => {
            const filterConfig = this.filtersSubject.value.find(f => f.id === appliedFilter.filterId);
            if (!filterConfig) return true;

            const itemValue = item[filterKey];
            return this.evaluateFilter(itemValue, appliedFilter.value, appliedFilter.operator);
          });
        });
      })
    );
  }

  private evaluateFilter(itemValue: any, filterValue: any, operator: AppliedFilter['operator']): boolean {
    if (itemValue === null || itemValue === undefined) return false;

    switch (operator) {
      case 'equals':
        return itemValue === filterValue;
      case 'contains':
        return String(itemValue).toLowerCase().includes(String(filterValue).toLowerCase());
      case 'startsWith':
        return String(itemValue).toLowerCase().startsWith(String(filterValue).toLowerCase());
      case 'endsWith':
        return String(itemValue).toLowerCase().endsWith(String(filterValue).toLowerCase());
      case 'greaterThan':
        return Number(itemValue) > Number(filterValue);
      case 'lessThan':
        return Number(itemValue) < Number(filterValue);
      case 'between':
        if (Array.isArray(filterValue) && filterValue.length === 2) {
          return Number(itemValue) >= Number(filterValue[0]) && Number(itemValue) <= Number(filterValue[1]);
        }
        return false;
      default:
        return itemValue === filterValue;
    }
  }

  private initializeDefaultFilters(): void {
    const defaultFilters: FilterConfig[] = [
      {
        id: '1',
        name: 'Status Filter',
        description: 'Filter by status',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        filters: [
          {
            id: 'status',
            label: 'Status',
            value: '',
            type: 'select',
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Pending', value: 'pending' }
            ],
            placeholder: 'Select status'
          }
        ]
      },
      {
        id: '2',
        name: 'Date Range Filter',
        description: 'Filter by date range',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        filters: [
          {
            id: 'dateRange',
            label: 'Date Range',
            value: '',
            type: 'date',
            placeholder: 'Select date range'
          }
        ]
      },
      {
        id: '3',
        name: 'Text Search Filter',
        description: 'Search in text fields',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        filters: [
          {
            id: 'search',
            label: 'Search',
            value: '',
            type: 'text',
            placeholder: 'Enter search term'
          }
        ]
      }
    ];

    this.filtersSubject.next(defaultFilters);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
