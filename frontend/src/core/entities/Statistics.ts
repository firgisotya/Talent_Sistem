export interface Statistics {
  totalBiodata: number;
  byPosition: Array<{
    posisiDilamar: string;
    _count: number;
  }>;
  byEducation: Array<{
    jenjangPendidikan: string;
    _count: number;
  }>;
  byGender: Array<{
    jenisKelamin: string;
    _count: number;
  }>;
}