export interface BiodataRequest {
  userId: string;
  personalInfo: any;
  education: any[];
  training: any[];
  workExperience: any[];
  skills: any[];
}

export interface BiodataResponse {
  id: string;
  userId: string;
  personalInfo: any;
  education: any[];
  training: any[];
  workExperience: any[];
  skills: any[];
  createdAt: string;
  updatedAt: string;
}