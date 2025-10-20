export interface ADUserDTONFS {
  id: string;
  name: string;
  email: string;
  department: string;
  manager: string;
}

export interface ELibGetRequestResponse {
  success: boolean;
  data: ElibDTO[];
  message: string;
}

export interface HttpResponseMessage {
  success: boolean;
  message: string;
  data?: any;
}

export interface HttpElibResponseMessage {
  success: boolean;
  message: string;
  data: ElibDTO[];
  totalCount: number;
}

export interface ElibDTO {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  createdDate: Date;
  modifiedDate: Date;
  author: string;
  status: string;
}

export interface HttpRequestResponseMessage {
  success: boolean;
  message: string;
  data?: any;
}

export interface SortInfo {
  field: string;
  direction: 'asc' | 'desc';
}

export interface RequestSubType {
  id: string;
  name: string;
  description: string;
}

export interface RequestType {
  id: string;
  name: string;
  description: string;
  subTypes: RequestSubType[];
}

export interface IndustryGroup {
  id: string;
  name: string;
  code: string;
  description: string;
}
