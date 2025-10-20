export interface OptionListDTO {
  id: string;
  name: string;
  value: any;
  label: string;
  description?: string;
  category?: string;
  isActive: boolean;
  isDefault?: boolean;
  sortOrder?: number;
  parentId?: string;
  children?: OptionListDTO[];
  metadata?: {
    color?: string;
    icon?: string;
    tooltip?: string;
    customAttributes?: { [key: string]: any };
  };
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy?: string;
}

export interface OptionListRequest {
  name: string;
  value: any;
  label: string;
  description?: string;
  category?: string;
  isActive?: boolean;
  isDefault?: boolean;
  sortOrder?: number;
  parentId?: string;
  metadata?: {
    color?: string;
    icon?: string;
    tooltip?: string;
    customAttributes?: { [key: string]: any };
  };
}

export interface OptionListResponse {
  success: boolean;
  message: string;
  data?: OptionListDTO;
  errors?: string[];
}

export interface OptionListListResponse {
  success: boolean;
  data: OptionListDTO[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface FiltersDataDTO {
  id: string;
  name: string;
  type: 'select' | 'multiselect' | 'text' | 'number' | 'date' | 'boolean' | 'range';
  options?: OptionListDTO[];
  placeholder?: string;
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
  defaultValue?: any;
  isActive: boolean;
  sortOrder?: number;
  category?: string;
  metadata?: {
    tooltip?: string;
    helpText?: string;
    customAttributes?: { [key: string]: any };
  };
}

export interface FilterGroupDTO {
  id: string;
  name: string;
  description?: string;
  filters: FiltersDataDTO[];
  isActive: boolean;
  sortOrder?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface FilterGroupRequest {
  name: string;
  description?: string;
  filters: string[]; // Array of filter IDs
  isActive?: boolean;
  sortOrder?: number;
}

export interface FilterGroupResponse {
  success: boolean;
  message: string;
  data?: FilterGroupDTO;
  errors?: string[];
}
