import React, { useState } from 'react';
import { Pagination } from '../../components/common';
import { formatDate } from '@/utils/formatters';

interface BiodataListPageProps {
  biodataList: any[];
  onViewDetail: (id: string) => void;
  onDelete: (id: string) => void;
}

export const BiodataListPage: React.FC<BiodataListPageProps> = ({ 
  biodataList, 
  onViewDetail, 
  onDelete 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(biodataList.length / itemsPerPage);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [biodataToDelete, setBiodataToDelete] = useState<string | null>(null);
  
  // Get biodata for the current page
  const currentBiodata = biodataList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleDeleteClick = (id: string) => {
    setBiodataToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (biodataToDelete) {
      onDelete(biodataToDelete);
      setShowDeleteModal(false);
      setBiodataToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setBiodataToDelete(null);
  };

  return (
    <div className="container-fluid">
      <div className="py-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 text-gray-900">Biodata Management</h1>
        </div>
        
        <div className="card shadow">
          <div className="table-responsive">
            <table className="table table-bordered table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Tempat, Tanggal Lahir</th>
                  <th scope="col">Position Applied</th>
                  {/* <th scope="col" className="text-end">Actions</th> */}
                </tr>
              </thead>
              <tbody>
                {currentBiodata.map((biodata) => (
                  <tr key={biodata.id}>
                    <td className="align-middle">
                      <div className="fw-medium">{biodata.nama || 'N/A'}</div>
                    </td>
                    <td className="align-middle">
                      <div className="text-muted">{biodata.tempatLahir || 'N/A'}, {formatDate(biodata.tanggalLahir) || 'N/A'}</div>
                    </td>
                    <td className="align-middle">
                      <div className="text-muted">{biodata.posisiDilamar || 'N/A'}</div>
                    </td>
                    {/* <td className="align-middle text-end">
                      <button
                        onClick={() => onViewDetail(biodata.id)}
                        className="btn btn-primary btn-sm me-2"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteClick(biodata.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="d-flex justify-content-center mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header bg-danger text-white">
                  <h5 className="modal-title">Confirm Delete</h5>
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this biodata record?</p>
                  <p className="text-muted">This action cannot be undone.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={cancelDelete}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={confirmDelete}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};