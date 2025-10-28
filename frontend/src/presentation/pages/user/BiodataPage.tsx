// src/presentation/pages/user/BiodataPage.tsx
import React from 'react';
import { BiodataFormContainer } from '@/presentation/components/forms/BiodataForm';

interface BiodataPageProps {
  biodata?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const BiodataPage: React.FC<BiodataPageProps> = ({ 
  biodata, 
  onSubmit, 
  onCancel 
}) => {
  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          {/* Header */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h2 className="h3 mb-1">
                  <i className="bi bi-file-earmark-person me-2 text-primary"></i>
                  Biodata Pelamar
                </h2>
                <p className="text-muted mb-0">
                  Lengkapi formulir biodata di bawah ini dengan informasi yang valid dan akurat.
                </p>
              </div>
            </div>
            <hr className="mt-3" />
          </div>
          
          {/* Form Container */}
          <BiodataFormContainer 
            initialData={biodata} 
            onSubmit={onSubmit} 
            onCancel={onCancel} 
          />
        </div>
      </div>
    </div>
  );
};