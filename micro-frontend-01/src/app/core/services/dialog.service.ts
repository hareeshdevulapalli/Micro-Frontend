import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface DialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error' | 'success';
}

export interface DialogResult {
  confirmed: boolean;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  private dialogSubject = new BehaviorSubject<{data: DialogData, result: (result: DialogResult) => void} | null>(null);
  
  showDialog(data: DialogData): Observable<DialogResult> {
    return new Observable(observer => {
      const resultHandler = (result: DialogResult) => {
        observer.next(result);
        observer.complete();
        this.dialogSubject.next(null);
      };
      
      this.dialogSubject.next({ data, result: resultHandler });
    });
  }
  
  getDialogData(): Observable<{data: DialogData, result: (result: DialogResult) => void} | null> {
    return this.dialogSubject.asObservable();
  }
}
