import React from 'react';

interface SkillFormProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export const SkillForm: React.FC<SkillFormProps> = ({ data, onChange }) => {
  const addSkill = () => {
    onChange([
      ...data,
      {
        namaSkill: '',
        deskripsi: ''
      }
    ]);
  };

  const removeSkill = (index: number) => {
    if (data.length > 1) {
      onChange(data.filter((_, i) => i !== index));
    }
  };

  const updateSkill = (index: number, field: string, value: string) => {
    const updatedData = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updatedData);
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-secondary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="bi bi-stars me-2"></i>
          17. SKILL
        </h5>
        <button 
          type="button" 
          className="btn btn-light btn-sm"
          onClick={addSkill}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Tambah Skill
        </button>
      </div>
      <div className="card-body">
        <div className="alert alert-secondary border-secondary mb-3">
          <i className="bi bi-lightbulb me-2"></i>
          <small>Tuliskan keahlian & keterampilan yang saat ini Anda miliki.</small>
        </div>

        {data.map((skill, index) => (
          <div key={index} className="border rounded p-3 mb-3 bg-light">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">
                <i className="bi bi-star-fill text-warning me-2"></i>
                Skill #{index + 1}
              </h6>
              {data.length > 1 && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeSkill(index)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Hapus
                </button>
              )}
            </div>
            
            <div className="row g-3">
              {/* Nama Skill */}
              <div className="col-md-6">
                <label className="form-label">
                  Nama Skill <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={skill.namaSkill}
                  onChange={(e) => updateSkill(index, 'namaSkill', e.target.value)}
                  placeholder="Contoh: JavaScript, Public Speaking, etc"
                  required
                />
              </div>

              {/* Deskripsi */}
              <div className="col-md-6">
                <label className="form-label">Deskripsi/Keterangan</label>
                <input
                  type="text"
                  className="form-control"
                  value={skill.deskripsi}
                  onChange={(e) => updateSkill(index, 'deskripsi', e.target.value)}
                  placeholder="Tingkat keahlian atau deskripsi singkat"
                />
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <div className="alert alert-warning">
            <i className="bi bi-exclamation-triangle me-2"></i>
            Belum ada skill yang ditambahkan. Klik tombol "Tambah Skill" untuk menambahkan.
          </div>
        )}
      </div>
    </div>
  );
};