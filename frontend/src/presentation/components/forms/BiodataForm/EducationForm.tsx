// src/presentation/components/forms/BiodataForm/EducationForm.tsx
import React from 'react';

interface EducationFormProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export const EducationForm: React.FC<EducationFormProps> = ({ data, onChange }) => {
  const addEducation = () => {
    onChange([
      ...data,
      {
        jenjangPendidikan: '',
        namaInstitusi: '',
        jurusan: '',
        tahunLulus: '',
        ipk: ''
      }
    ]);
  };

  const removeEducation = (index: number) => {
    if (data.length > 1) {
      onChange(data.filter((_, i) => i !== index));
    }
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const updatedData = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updatedData);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="bi bi-mortarboard-fill me-2"></i>
          14. PENDIDIKAN TERAKHIR
        </h5>
        <button 
          type="button" 
          className="btn btn-light btn-sm"
          onClick={addEducation}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Tambah Pendidikan
        </button>
      </div>
      <div className="card-body">
        {data.map((edu, index) => (
          <div key={index} className="border rounded p-3 mb-3 bg-light">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 text-success">
                <i className="bi bi-book me-2"></i>
                Pendidikan #{index + 1}
              </h6>
              {data.length > 1 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeEducation(index)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Hapus
                </button>
              )}
            </div>
            
            <div className="row g-3">
              {/* Jenjang Pendidikan */}
              <div className="col-md-4">
                <label className="form-label">
                  Jenjang Pendidikan <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select"
                  value={edu.jenjangPendidikan}
                  onChange={(e) => updateEducation(index, 'jenjangPendidikan', e.target.value)}
                  required
                >
                  <option value="">Pilih Jenjang</option>
                  <option value="SD">SD</option>
                  <option value="SMP">SMP</option>
                  <option value="SMA/SMK">SMA/SMK</option>
                  <option value="D3">D3 (Diploma 3)</option>
                  <option value="D4">D4 (Diploma 4)</option>
                  <option value="S1">S1 (Sarjana)</option>
                  <option value="S2">S2 (Magister)</option>
                  <option value="S3">S3 (Doktor)</option>
                </select>
              </div>

              {/* Nama Institusi */}
              <div className="col-md-4">
                <label className="form-label">
                  Nama Institusi Akademik <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.namaInstitusi}
                  onChange={(e) => updateEducation(index, 'namaInstitusi', e.target.value)}
                  required
                  placeholder="Nama sekolah/universitas"
                />
              </div>

              {/* Jurusan */}
              <div className="col-md-4">
                <label className="form-label">Jurusan</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.jurusan}
                  onChange={(e) => updateEducation(index, 'jurusan', e.target.value)}
                  placeholder="Jurusan (jika ada)"
                />
              </div>

              {/* Tahun Lulus */}
              <div className="col-md-6">
                <label className="form-label">
                  Tahun Lulus <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.tahunLulus}
                  onChange={(e) => updateEducation(index, 'tahunLulus', e.target.value)}
                  placeholder="Contoh: 2020"
                  maxLength={4}
                />
              </div>

              {/* IPK */}
              <div className="col-md-6">
                <label className="form-label">IPK</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.ipk}
                  onChange={(e) => updateEducation(index, 'ipk', e.target.value)}
                  placeholder="Contoh: 3.50"
                />
                <div className="form-text">Kosongkan jika tidak ada IPK</div>
              </div>
            </div>
          </div>
        ))}
        
        {data.length === 0 && (
          <div className="alert alert-info">
            <i className="bi bi-info-circle me-2"></i>
            Klik tombol "Tambah Pendidikan" untuk menambahkan riwayat pendidikan Anda.
          </div>
        )}
      </div>
    </div>
  );
};