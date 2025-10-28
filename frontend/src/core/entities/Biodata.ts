export interface PendidikanTerakhir {
  id?: string;
  jenjangPendidikan: string;
  namaInstitusi: string;
  jurusan?: string;
  tahunLulus: string;
  ipk?: string;
}

export interface RiwayatPelatihan {
  id?: string;
  namaKursus: string;
  sertifikat: boolean;
  tahun: string;
}

export interface RiwayatPekerjaan {
  id?: string;
  namaPerusahaan: string;
  posisiTerakhir: string;
  pendapatanTerakhir: number;
  tahun: string;
}

export interface Skill {
  id?: string;
  namaSkill: string;
  deskripsi?: string;
}

export interface Biodata {
  id: string;
  userId: string;
  posisiDilamar: string;
  nama: string;
  noKtp: string;
  tempatLahir: string;
  tanggalLahir: Date;
  jenisKelamin: 'LAKI-LAKI' | 'PEREMPUAN';
  agama: string;
  golonganDarah?: string;
  status: string;
  alamatKtp: string;
  alamatTinggal: string;
  email: string;
  noTelp: string;
  kontakDaruratNama: string;
  kontakDaruratHubungan: string;
  bersediaDitempatkan: boolean;
  penghasilanDiharapkan: number;
  pendidikan: PendidikanTerakhir[];
  pelatihan: RiwayatPelatihan[];
  pekerjaan: RiwayatPekerjaan[];
  skills: Skill[];
  createdAt: Date;
  updatedAt: Date;
  user?: {
    email: string;
  };
}