export interface AdminRequest {
  action: string;
  data: any;
}

export interface AdminResponse {
  message: string;
  data: any;
}

export interface StatisticsResponse {
  totalUsers: number;
  totalBiodata: number;
  pendingBiodata: number;
  approvedBiodata: number;
}