import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface KeyValuePair {
  key: string;
  value: any;
}

export interface AppConfigDTO {
  id: string;
  key: string;
  value: any;
  description?: string;
  category?: string;
  isActive: boolean;
  createdDate: Date;
  modifiedDate: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private configSubject = new BehaviorSubject<Map<string, any>>(new Map());
  public config$ = this.configSubject.asObservable();

  private mockConfig: AppConfigDTO[] = [
    {
      id: '1',
      key: 'app.name',
      value: 'NFS Management System',
      description: 'Application name',
      category: 'general',
      isActive: true,
      createdDate: new Date(),
      modifiedDate: new Date()
    },
    {
      id: '2',
      key: 'app.version',
      value: '1.0.0',
      description: 'Application version',
      category: 'general',
      isActive: true,
      createdDate: new Date(),
      modifiedDate: new Date()
    }
  ];

  constructor() {
    this.loadConfig();
  }

  private loadConfig(): void {
    const configMap = new Map<string, any>();
    this.mockConfig.forEach(config => {
      if (config.isActive) {
        configMap.set(config.key, config.value);
      }
    });
    this.configSubject.next(configMap);
  }

  getConfig(key: string): any {
    const config = this.configSubject.value.get(key);
    return config;
  }

  setConfig(key: string, value: any): void {
    const currentConfig = this.configSubject.value;
    currentConfig.set(key, value);
    this.configSubject.next(new Map(currentConfig));
  }

  getAllConfig(): Observable<Map<string, any>> {
    return this.config$;
  }

  getConfigByCategory(category: string): AppConfigDTO[] {
    return this.mockConfig.filter(config => config.category === category && config.isActive);
  }

  updateConfig(configId: string, updates: Partial<AppConfigDTO>): Observable<boolean> {
    const configIndex = this.mockConfig.findIndex(config => config.id === configId);
    if (configIndex !== -1) {
      this.mockConfig[configIndex] = { ...this.mockConfig[configIndex], ...updates };
      this.loadConfig();
      return new Observable(observer => {
        observer.next(true);
        observer.complete();
      });
    }
    return new Observable(observer => {
      observer.next(false);
      observer.complete();
    });
  }
}