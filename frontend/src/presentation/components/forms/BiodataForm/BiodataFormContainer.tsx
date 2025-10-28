// src/presentation/components/forms/BiodataForm/BiodataFormContainer.tsx
import React, { useState, useEffect } from 'react';
import { PersonalInfoForm } from './PersonalInfoForm';
import { EducationForm } from './EducationForm';
import { TrainingForm } from './TrainingForm';
import { WorkExperienceForm } from './WorkExperienceForm';
import { SkillForm } from './SkillForm';
import { AdditionalInfoForm } from './AdditionalInfoForm';
import { usePosition } from '@/presentation/hooks/usePosition';
import { diContainer } from '@/di/container';

interface BiodataFormContainerProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const BiodataFormContainer: React.FC<BiodataFormContainerProps> = ({ 
  initialData, 
  onSubmit, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    // Personal Info
    posisiDilamar: initialData?.posisiDilamar || '',
    nama: initialData?.nama || '',
    noKtp: initialData?.noKtp || '',
    tempatLahir: initialData?.tempatLahir || '',
    tanggalLahir: initialData?.tanggalLahir || '',
    jenisKelamin: initialData?.jenisKelamin || '',
    agama: initialData?.agama || '',
    golonganDarah: initialData?.golonganDarah || '',
    status: initialData?.status || '',
    alamatKtp: initialData?.alamatKtp || '',
    alamatTinggal: initialData?.alamatTinggal || '',
    email: initialData?.email || '',
    noTelp: initialData?.noTelp || '',
    kontakDaruratNama: initialData?.kontakDaruratNama || '',
    kontakDaruratHubungan: initialData?.kontakDaruratHubungan || '',
    
    // Arrays
    pendidikan: initialData?.pendidikan || [{
      jenjangPendidikan: '',
      namaInstitusi: '',
      jurusan: '',
      tahunLulus: '',
      ipk: ''
    }],
    pelatihan: initialData?.pelatihan || [{
      namaKursus: '',
      sertifikat: false,
      tahun: ''
    }],
    pekerjaan: initialData?.pekerjaan || [{
      namaPerusahaan: '',
      posisiTerakhir: '',
      pendapatanTerakhir: 0,
      tahun: ''
    }],
    skills: initialData?.skills || [{
      namaSkill: '',
      deskripsi: ''
    }],
    
    // Additional Info
    bersediaDitempatkan: initialData?.bersediaDitempatkan || false,
    penghasilanDiharapkan: initialData?.penghasilanDiharapkan || 0
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const { positions, fetchAllPositions } = usePosition({
    getAllPositionsUseCase: diContainer.getAllPositionsUseCase,
    createPositionUseCase: diContainer.createPositionUseCase,
    updatePositionUseCase: diContainer.updatePositionUseCase,
    deletePositionUseCase: diContainer.deletePositionUseCase,
  });

  useEffect(() => {
    fetchAllPositions().catch(() => {});
  }, []);

  const handlePersonalInfoChange = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleEducationChange = (data: any[]) => {
    setFormData(prev => ({ ...prev, pendidikan: data }));
  };

  const handleTrainingChange = (data: any[]) => {
    setFormData(prev => ({ ...prev, pelatihan: data }));
  };

  const handleWorkExperienceChange = (data: any[]) => {
    setFormData(prev => ({ ...prev, pekerjaan: data }));
  };

  const handleSkillChange = (data: any[]) => {
    setFormData(prev => ({ ...prev, skills: data }));
  };

  const handleAdditionalInfoChange = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleSaveConfirmation = async () => {
    setShowConfirmationModal(false);
    
    // Validasi data
    if (!formData.nama || !formData.noKtp || !formData.email) {
      alert('Mohon lengkapi semua field yang wajib diisi (*)');
      return;
    }

    // Clean up the form data to ensure it only contains the correct fields
    const cleanedData = {
      // Personal Info
      posisiDilamar: formData.posisiDilamar,
      nama: formData.nama,
      noKtp: formData.noKtp,
      tempatLahir: formData.tempatLahir,
      tanggalLahir: formData.tanggalLahir,
      jenisKelamin: formData.jenisKelamin,
      agama: formData.agama,
      golonganDarah: formData.golonganDarah,
      status: formData.status,
      alamatKtp: formData.alamatKtp,
      alamatTinggal: formData.alamatTinggal,
      email: formData.email,
      noTelp: formData.noTelp,
      kontakDaruratNama: formData.kontakDaruratNama,
      kontakDaruratHubungan: formData.kontakDaruratHubungan,
      
      // Arrays
      pendidikan: formData.pendidikan.map((edu: any) => ({
        jenjangPendidikan: edu.jenjangPendidikan,
        namaInstitusi: edu.namaInstitusi,
        jurusan: edu.jurusan,
        tahunLulus: edu.tahunLulus,
        ipk: edu.ipk
      })),
      pelatihan: formData.pelatihan.map((train: any) => ({
        namaKursus: train.namaKursus,
        sertifikat: train.sertifikat,
        tahun: train.tahun
      })),
      pekerjaan: formData.pekerjaan.map((work: any) => ({
        namaPerusahaan: work.namaPerusahaan,
        posisiTerakhir: work.posisiTerakhir,
        pendapatanTerakhir: work.pendapatanTerakhir,
        tahun: work.tahun
      })),
      skills: formData.skills.map((skill: any) => ({
        namaSkill: skill.namaSkill,
        deskripsi: skill.deskripsi
      })),
      
      // Additional Info
      bersediaDitempatkan: formData.bersediaDitempatkan,
      penghasilanDiharapkan: formData.penghasilanDiharapkan
    };

    setIsSubmitting(true);
    try {
      await onSubmit(cleanedData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmationModal(true);
  };

  const handleCancelSubmit = () => {
    setShowConfirmationModal(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <form onSubmit={handleSubmit} className="biodata-form">

      {/* 1. Personal Information */}
      <PersonalInfoForm 
        data={formData}
        onChange={handlePersonalInfoChange}
        positions={positions}
      />

      {/* 2. Education */}
      <EducationForm 
        data={formData.pendidikan}
        onChange={handleEducationChange}
      />

      {/* 3. Training */}
      <TrainingForm 
        data={formData.pelatihan}
        onChange={handleTrainingChange}
      />

      {/* 4. Work Experience */}
      <WorkExperienceForm 
        data={formData.pekerjaan}
        onChange={handleWorkExperienceChange}
      />

      {/* 5. Skills */}
      <SkillForm 
        data={formData.skills}
        onChange={handleSkillChange}
      />

      {/* 6. Additional Information */}
      <AdditionalInfoForm 
        data={formData}
        onChange={handleAdditionalInfoChange}
      />

      {/* Action Buttons */}
      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <button
              type="button"
              className="btn btn-outline-secondary btn-lg"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              <i className="bi bi-x-circle me-2"></i>
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Menyimpan...
                </>
              ) : (
                <>
                  <i className="bi bi-save me-2"></i>
                  Kirim Data
                </>
              )}
            </button>
          </div>
          <div className="text-center mt-3">
            <small className="text-muted">
              <i className="bi bi-shield-check me-1"></i>
              Data Anda akan disimpan dengan aman
            </small>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button (Fixed) */}
      <button
        type="button"
        className="btn btn-primary rounded-circle position-fixed"
        style={{ bottom: '20px', right: '20px', width: '50px', height: '50px', zIndex: 1000 }}
        onClick={scrollToTop}
        title="Kembali ke atas"
      >
        <i className="bi bi-arrow-up"></i>
      </button>

      {/* Confirmation Modal */}
      {showConfirmationModal && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  Konfirmasi Penyimpanan
                </h5>
              </div>
              <div className="modal-body">
                <p>Apakah Anda yakin ingin menyimpan biodata ini?</p>
                <p className="text-muted small">
                  Pastikan semua data yang Anda masukkan sudah benar dan lengkap.
                </p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelSubmit}
                  disabled={isSubmitting}
                >
                  <i className="bi bi-x-circle me-1"></i>
                  Batal
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSaveConfirmation}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-1"></i>
                      Kirim
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};