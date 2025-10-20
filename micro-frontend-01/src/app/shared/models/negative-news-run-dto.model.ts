export interface NegativeNewsRunDTO {
  id: string;
  runId: string;
  runName: string;
  description?: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: Date;
  endTime?: Date;
  duration?: number; // in milliseconds
  totalRecords: number;
  processedRecords: number;
  failedRecords: number;
  successRate: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  configuration: {
    dataSource: string;
    filters: any[];
    outputFormat: string;
    notificationSettings: {
      email: string[];
      onComplete: boolean;
      onFailure: boolean;
    };
  };
  results?: {
    filePath?: string;
    downloadUrl?: string;
    errorLog?: string[];
    summary: {
      totalProcessed: number;
      successful: number;
      failed: number;
      warnings: number;
    };
  };
  metadata: {
    version: string;
    environment: string;
    serverInfo: {
      hostname: string;
      ip: string;
      os: string;
    };
  };
}

export interface NegativeNewsRunRequest {
  runName: string;
  description?: string;
  dataSource: string;
  filters: any[];
  outputFormat: string;
  notificationSettings: {
    email: string[];
    onComplete: boolean;
    onFailure: boolean;
  };
}

export interface NegativeNewsRunResponse {
  success: boolean;
  message: string;
  data?: NegativeNewsRunDTO;
  errors?: string[];
}

export interface NegativeNewsRunListResponse {
  success: boolean;
  data: NegativeNewsRunDTO[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
