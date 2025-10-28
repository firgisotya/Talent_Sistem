// src/presentation/components/forms/BiodataForm/AdditionalInfoForm.tsx
import React from 'react';

interface AdditionalInfoFormProps {
  data: any;
  onChange: (data: any) => void;
}

export const AdditionalInfoForm: React.FC<AdditionalInfoFormProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    onChange({
      ...data,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseFloat(value) || 0 : value
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">
          <i className="bi bi-question-circle-fill me-2"></i>
          PERTANYAAN TAMBAHAN
        </h5>
      </div>
      <div className="card-body">
        <div className="row g-4">
          {/* Bersedia Ditempatkan */}
          <div className="col-12">
            <div className="card border-primary">
              <div className="card-body">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    name="bersediaDitempatkan"
                    id="bersediaDitempatkan"
                    checked={data.bersediaDitempatkan || false}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-bold" htmlFor="bersediaDitempatkan">
                    18. BERSEDIA DITEMPATKAN DI SELURUH KANTOR PERUSAHAAN
                  </label>
                </div>
                <div className="mt-2">
                  <span className={`badge ${data.bersediaDitempatkan ? 'bg-success' : 'bg-danger'}`}>
                    {data.bersediaDitempatkan ? 'YA' : 'TIDAK'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Penghasilan yang Diharapkan */}
          <div className="col-md-6">
            <label className="form-label fw-bold">
              19. PENGHASILAN YANG DIHARAPKAN <span className="text-danger">*</span>
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text">
                <i className="bi bi-currency-dollar"></i>
              </span>
              <span className="input-group-text">Rp</span>
              <input
                type="number"
                className="form-control"
                name="penghasilanDiharapkan"
                value={data.penghasilanDiharapkan || 0}
                onChange={handleChange}
                placeholder="5000000"
                min="0"
                step="100000"
                required
              />
              <span className="input-group-text">/Bulan</span>
            </div>
            {data.penghasilanDiharapkan > 0 && (
              <div className="form-text text-success fw-bold mt-2">
                <i className="bi bi-check-circle me-1"></i>
                {formatCurrency(data.penghasilanDiharapkan)} per bulan
              </div>
            )}
            <div className="form-text mt-1">
              <i className="bi bi-info-circle me-1"></i>
              Masukkan angka tanpa titik atau koma
            </div>
          </div>
        </div>

        <div className="alert alert-info mt-4 mb-0">
          <i className="bi bi-info-circle-fill me-2"></i>
          <strong>Catatan:</strong> Informasi ini akan membantu kami dalam proses rekrutmen dan penempatan.
        </div>
      </div>
    </div>
  );
};