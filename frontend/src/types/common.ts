// Common types used throughout the application

// User-related types
export interface User {
  id: string;
  email: string;
  password: string;
  role: string; // admin, user
  createdAt: string;
  updatedAt: string;
}

// Biodata-related types
export interface Biodata {
  id: string;
  userId: string;
  user?: User;
  
  // Data Pribadi Pelamar
  posisiDilamar: string;
  nama: string;
  noKtp: string;
  tempatLahir: string;
  tanggalLahir: string; // or Date if converted
  jenisKelamin: string; // LAKI-LAKI/PEREMPUAN
  agama: string;
  golonganDarah?: string;
  status: string; // Belum Menikah/Menikah/Cerai
  alamatKtp: string;
  alamatTinggal: string;
  email: string;
  noTelp: string;
  
  // Kontak Darurat
  kontakDaruratNama: string;
  kontakDaruratHubungan: string;
  
  // Pendapatan & Kesediaan
  bersediaDitempatkan: boolean;
  penghasilanDiharapkan: number;
  
  createdAt: string;
  updatedAt: string;
  
  // Relations
  pendidikan?: PendidikanTerakhir[];
  pelatihan?: RiwayatPelatihan[];
  pekerjaan?: RiwayatPekerjaan[];
  skills?: Skill[];
}

export interface PendidikanTerakhir {
  id: string;
  biodataId: string;
  biodata?: Biodata;
  
  jenjangPendidikan: string; // SD, SMP, SMA, D3, S1, S2, S3
  namaInstitusi: string;
  jurusan?: string;
  tahunLulus: string;
  ipk?: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface RiwayatPelatihan {
  id: string;
  biodataId: string;
  biodata?: Biodata;
  
  namaKursus: string;
  sertifikat: boolean; // ada/tidak
  tahun: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface RiwayatPekerjaan {
  id: string;
  biodataId: string;
  biodata?: Biodata;
  
  namaPerusahaan: string;
  posisiTerakhir: string;
  pendapatanTerakhir: number;
  tahun: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  biodataId: string;
  biodata?: Biodata;
  
  namaSkill: string;
  deskripsi?: string;
  
  createdAt: string;
  updatedAt: string;
}

// Position-related types
export interface Position {
  id: string;
  namaPosisi: string;
  deskripsi?: string;
  isActive: boolean;
  
  createdAt: string;
  updatedAt: string;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form-related types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'date' | 'select' | 'textarea' | 'number' | 'checkbox';
  required: boolean;
  options?: string[];
}

// UI component types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
}

// Error types
export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

// State management types
export interface LoadingState {
  loading: boolean;
  error: string | null;
}

// Authentication types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}