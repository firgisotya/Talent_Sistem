// src/presentation/components/forms/BiodataForm/TrainingForm.tsx
import React from 'react';

interface TrainingFormProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export const TrainingForm: React.FC<TrainingFormProps> = ({ data, onChange }) => {
  const addTraining = () => {
    onChange([
      ...data,
      {
        namaKursus: '',
        sertifikat: false,
        tahun: ''
      }
    ]);
  };

  const removeTraining = (index: number) => {
    if (data.length > 1) {
      onChange(data.filter((_, i) => i !== index));
    }
  };

  const updateTraining = (index: number, field: string, value: string | boolean) => {
    const updatedData = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updatedData);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="bi bi-journal-bookmark-fill me-2"></i>
          15. RIWAYAT DIKLAT / PELATIHAN
        </h5>
        <button 
          type="button" 
          className="btn btn-light btn-sm"
          onClick={addTraining}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Tambah Pelatihan
        </button>
      </div>
      <div className="card-body">
        {data.map((training, index) => (
          <div key={index} className="border rounded p-3 mb-3 bg-light">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 text-success">
                <i className="bi bi-journal me-2"></i>
                Pelatihan #{index + 1}
              </h6>
              {data.length > 1 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeTraining(index)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Hapus
                </button>
              )}
            </div>
            
            <div className="row g-3">
              {/* Kursus Name */}
              <div className="col-md-6">
                <label className="form-label">
                  Nama Kursus
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={training.namaKursus}
                  onChange={(e) => updateTraining(index, 'namaKursus', e.target.value)}
                  placeholder="Nama kursus/pelatihan"
                />
              </div>

              {/* Tahun */}
              <div className="col-md-6">
                <label className="form-label">
                  Tahun
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={training.tahun}
                  onChange={(e) => updateTraining(index, 'tahun', e.target.value)}
                  placeholder="Contoh: 2022"
                />
              </div>

              {/* Sertifikat */}
              <div className="col-md-12">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`sertifikat${index}`}
                    checked={training.sertifikat}
                    onChange={(e) => updateTraining(index, 'sertifikat', e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor={`sertifikat${index}`}>
                    Sertifikat
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {data.length === 0 && (
          <div className="alert alert-info">
            <i className="bi bi-info-circle me-2"></i>
            Klik tombol "Tambah Pelatihan" untuk menambahkan riwayat pelatihan Anda.
          </div>
        )}
      </div>
    </div>
  );
};