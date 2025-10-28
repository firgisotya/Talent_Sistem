export interface PositionRequest {
  title: string;
  description: string;
  department: string;
  requirements: string[];
}

export interface PositionResponse {
  id: string;
  title: string;
  description: string;
  department: string;
  requirements: string[];
  createdAt: string;
  updatedAt: string;
}