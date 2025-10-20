import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private loadingCount = 0;

  public loading$ = this.loadingSubject.asObservable();

  constructor() { }

  show(): void {
    this.loadingCount++;
    this.loadingSubject.next(true);
  }

  hide(): void {
    this.loadingCount = Math.max(0, this.loadingCount - 1);
    if (this.loadingCount === 0) {
      this.loadingSubject.next(false);
    }
  }

  isLoading(): boolean {
    return this.loadingSubject.value;
  }

  reset(): void {
    this.loadingCount = 0;
    this.loadingSubject.next(false);
  }

  withLoading<T>(operation: () => Observable<T>): Observable<T> {
    this.show();
    return operation().pipe(
      finalize(() => this.hide())
    );
  }
}

// Import finalize operator
import { finalize } from 'rxjs/operators';