// src/presentation/components/forms/BiodataForm/WorkExperienceForm.tsx
import React from 'react';

interface WorkExperienceFormProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export const WorkExperienceForm: React.FC<WorkExperienceFormProps> = ({ data, onChange }) => {
  const addExperience = () => {
    onChange([
      ...data,
      {
        namaPerusahaan: '',
        posisiTerakhir: '',
        pendapatanTerakhir: 0,
        tahun: ''
      }
    ]);
  };

  const removeExperience = (index: number) => {
    if (data.length > 1) {
      onChange(data.filter((_, i) => i !== index));
    }
  };

  const updateExperience = (index: number, field: string, value: string | number) => {
    const updatedData = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updatedData);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="bi bi-briefcase-fill me-2"></i>
          16. PENGALAMAN KERJA
        </h5>
        <button 
          type="button" 
          className="btn btn-light btn-sm"
          onClick={addExperience}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Tambah Pengalaman
        </button>
      </div>
      <div className="card-body">
        {data.map((exp, index) => (
          <div key={index} className="border rounded p-3 mb-3 bg-light">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 text-success">
                <i className="bi bi-briefcase me-2"></i>
                Pengalaman Kerja #{index + 1}
              </h6>
              {data.length > 1 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeExperience(index)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Hapus
                </button>
              )}
            </div>
            
            <div className="row g-3">
              {/* Nama Perusahaan */}
              <div className="col-md-6">
                <label className="form-label">
                  Nama Perusahaan <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={exp.namaPerusahaan}
                  onChange={(e) => updateExperience(index, 'namaPerusahaan', e.target.value)}
                  placeholder="Nama perusahaan"
                  required
                />
              </div>

              {/* Posisi Terakhir */}
              <div className="col-md-6">
                <label className="form-label">
                  Posisi Terakhir <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={exp.posisiTerakhir}
                  onChange={(e) => updateExperience(index, 'posisiTerakhir', e.target.value)}
                  placeholder="Posisi/jabatan terakhir"
                  required
                />
              </div>

              {/* Pendapatan Terakhir */}
              <div className="col-md-6">
                <label className="form-label">
                  Pendapatan Terakhir <span className="text-danger">*</span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  value={exp.pendapatanTerakhir}
                  onChange={(e) => updateExperience(index, 'pendapatanTerakhir', Number(e.target.value))}
                  placeholder="Contoh: 5000000"
                  required
                />
              </div>

              {/* Tahun */}
              <div className="col-md-6">
                <label className="form-label">
                  Tahun <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={exp.tahun}
                  onChange={(e) => updateExperience(index, 'tahun', e.target.value)}
                  placeholder="Contoh: 2020-2022"
                  required
                />
              </div>
            </div>
          </div>
        ))}
        
        {data.length === 0 && (
          <div className="alert alert-info">
            <i className="bi bi-info-circle me-2"></i>
            Klik tombol "Tambah Pengalaman" untuk menambahkan riwayat pengalaman kerja Anda.
          </div>
        )}
      </div>
    </div>
  );
};