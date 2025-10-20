import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface DocContributeRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  contributor: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  tags: string[];
  attachments: string[];
}

export interface DocContributeResponse {
  success: boolean;
  message: string;
  data?: DocContributeRequest;
  errors?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DocContributeService {
  private baseUrl = 'http://localhost:3000/api/doc-contribute';

  constructor(private http: HttpClient) { }

  // Get all document contribution requests
  getRequests(): Observable<DocContributeRequest[]> {
    // Mock implementation
    const mockRequests: DocContributeRequest[] = [
      {
        id: '1',
        title: 'API Documentation Update',
        description: 'Update the API documentation for the new endpoints',
        category: 'Documentation',
        priority: 'high',
        status: 'pending',
        contributor: 'john.doe@example.com',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        dueDate: new Date('2024-02-15'),
        tags: ['api', 'documentation', 'backend'],
        attachments: ['api-spec.pdf']
      },
      {
        id: '2',
        title: 'User Guide Revision',
        description: 'Revise the user guide for the new features',
        category: 'User Guide',
        priority: 'medium',
        status: 'in-progress',
        contributor: 'jane.smith@example.com',
        assignedTo: 'tech-writer@example.com',
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-20'),
        dueDate: new Date('2024-02-10'),
        tags: ['user-guide', 'frontend', 'features'],
        attachments: ['user-guide-draft.docx']
      }
    ];

    return of(mockRequests);
  }

  // Get a specific request by ID
  getRequest(id: string): Observable<DocContributeRequest | null> {
    return this.getRequests().pipe(
      map(requests => requests.find(req => req.id === id) || null)
    );
  }

  // Create a new document contribution request
  createRequest(request: Partial<DocContributeRequest>): Observable<DocContributeResponse> {
    const newRequest: DocContributeRequest = {
      id: this.generateId(),
      title: request.title || '',
      description: request.description || '',
      category: request.category || '',
      priority: request.priority || 'medium',
      status: 'pending',
      contributor: request.contributor || '',
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: request.dueDate,
      tags: request.tags || [],
      attachments: request.attachments || []
    };

    return of({
      success: true,
      message: 'Document contribution request created successfully',
      data: newRequest
    });
  }

  // Update an existing request
  updateRequest(id: string, updates: Partial<DocContributeRequest>): Observable<DocContributeResponse> {
    return this.getRequest(id).pipe(
      map(request => {
        if (!request) {
          return {
            success: false,
            message: 'Request not found',
            errors: ['Request with the specified ID was not found']
          };
        }

        const updatedRequest = {
          ...request,
          ...updates,
          updatedAt: new Date()
        };

        return {
          success: true,
          message: 'Request updated successfully',
          data: updatedRequest
        };
      })
    );
  }

  // Delete a request
  deleteRequest(id: string): Observable<DocContributeResponse> {
    return of({
      success: true,
      message: 'Request deleted successfully'
    });
  }

  // Assign a request to someone
  assignRequest(id: string, assignedTo: string): Observable<DocContributeResponse> {
    return this.updateRequest(id, { assignedTo, status: 'in-progress' });
  }

  // Change request status
  changeStatus(id: string, status: DocContributeRequest['status']): Observable<DocContributeResponse> {
    return this.updateRequest(id, { status });
  }

  // Get requests by status
  getRequestsByStatus(status: DocContributeRequest['status']): Observable<DocContributeRequest[]> {
    return this.getRequests().pipe(
      map(requests => requests.filter(req => req.status === status))
    );
  }

  // Get requests by contributor
  getRequestsByContributor(contributor: string): Observable<DocContributeRequest[]> {
    return this.getRequests().pipe(
      map(requests => requests.filter(req => req.contributor === contributor))
    );
  }

  // Search requests
  searchRequests(query: string): Observable<DocContributeRequest[]> {
    return this.getRequests().pipe(
      map(requests => requests.filter(req => 
        req.title.toLowerCase().includes(query.toLowerCase()) ||
        req.description.toLowerCase().includes(query.toLowerCase()) ||
        req.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      ))
    );
  }

  // Get statistics
  getStatistics(): Observable<{
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    rejected: number;
  }> {
    return this.getRequests().pipe(
      map(requests => ({
        total: requests.length,
        pending: requests.filter(req => req.status === 'pending').length,
        inProgress: requests.filter(req => req.status === 'in-progress').length,
        completed: requests.filter(req => req.status === 'completed').length,
        rejected: requests.filter(req => req.status === 'rejected').length
      }))
    );
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
