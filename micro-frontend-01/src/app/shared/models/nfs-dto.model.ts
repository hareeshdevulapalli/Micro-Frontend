export interface NfsDTO {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  type: 'file' | 'directory' | 'link' | 'special';
  size: number;
  permissions: string;
  owner: string;
  group: string;
  createdAt: Date;
  updatedAt: Date;
  lastAccessed: Date;
  path: string;
  parentPath?: string;
  children?: NfsDTO[];
  metadata: {
    checksum?: string;
    mimeType?: string;
    encoding?: string;
    tags?: string[];
    customAttributes?: { [key: string]: any };
  };
}

export interface NfsDashboardEntry {
  id: string;
  name: string;
  type: 'file' | 'directory';
  size: number;
  lastModified: Date;
  status: 'active' | 'inactive' | 'pending';
  owner: string;
  path: string;
  icon?: string;
  color?: string;
  tags?: string[];
  isSelected?: boolean;
  isExpanded?: boolean;
  children?: NfsDashboardEntry[];
}

export interface NfsApprovalDashboardEntry {
  id: string;
  requestId: string;
  requester: string;
  requestType: 'create' | 'update' | 'delete' | 'move' | 'copy';
  targetPath: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  comments?: string;
  attachments?: string[];
  metadata: {
    fileSize?: number;
    fileType?: string;
    originalPath?: string;
    destinationPath?: string;
    reason?: string;
  };
}

export interface NfsApproveDashboardRequest {
  id: string;
  action: 'approve' | 'reject';
  comments?: string;
  reviewedBy: string;
  reviewedAt: Date;
}

export interface NfsDashboardResponse {
  success: boolean;
  data: NfsDashboardEntry[];
  totalCount: number;
  message?: string;
  errors?: string[];
}

export interface NfsApprovalResponse {
  success: boolean;
  data: NfsApprovalDashboardEntry[];
  totalCount: number;
  message?: string;
  errors?: string[];
}

export interface NfsOperationRequest {
  operation: 'create' | 'update' | 'delete' | 'move' | 'copy' | 'rename';
  targetPath: string;
  sourcePath?: string;
  newName?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  metadata?: { [key: string]: any };
}

export interface NfsOperationResponse {
  success: boolean;
  message: string;
  data?: NfsDTO;
  errors?: string[];
  requestId?: string;
}

export interface HttpNfsResponseMessage {
  success: boolean;
  message: string;
  data: NfsDTO[];
  totalCount: number;
}

export interface HttpNfsCountryResponseMessage {
  success: boolean;
  message: string;
  data: any[];
  totalCount: number;
}

export interface HttpNfsUserSearchRequest {
  searchTerm: string;
  filters?: {
    department?: string;
    role?: string;
    status?: string;
  };
  pageSize?: number;
  pageNumber?: number;
}
