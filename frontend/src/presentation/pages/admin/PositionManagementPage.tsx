import React, { useState } from 'react';

interface PositionManagementPageProps {
  positions: any[];
  onCreatePosition: (positionData: any) => void;
  onUpdatePosition: (id: string, positionData: any) => void;
  onDeletePosition: (id: string) => void;
}

export const PositionManagementPage: React.FC<PositionManagementPageProps> = ({ 
  positions, 
  onCreatePosition, 
  onUpdatePosition, 
  onDeletePosition 
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPosition, setEditingPosition] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [positionToDelete, setPositionToDelete] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    namaPosisi: '',
    deskripsi: '',
    isActive: true
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: e.target.type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingPosition) {
      // Update existing position
      onUpdatePosition(editingPosition.id, formData);
      setEditingPosition(null);
    } else {
      // Create new position
      onCreatePosition(formData);
    }
    
    // Reset form
    setFormData({
      namaPosisi: '',
      deskripsi: '',
      isActive: true
    });
    setShowCreateForm(false);
  };

  const startEditing = (position: any) => {
    setEditingPosition(position);
    setFormData({
      namaPosisi: position.namaPosisi,
      deskripsi: position.deskripsi || '',
      isActive: position.isActive
    });
    setShowCreateForm(true);
  };

  const cancelEdit = () => {
    setEditingPosition(null);
    setShowCreateForm(false);
    setFormData({
      namaPosisi: '',
      deskripsi: '',
      isActive: true
    });
  };

  const handleDeleteClick = (id: string) => {
    setPositionToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (positionToDelete) {
      onDeletePosition(positionToDelete);
      setShowDeleteModal(false);
      setPositionToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setPositionToDelete(null);
  };

  return (
    <div className="container-fluid">
      <div className="py-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 text-gray-900">Position Management</h1>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary"
          >
            Add Position
          </button>
        </div>

        {showCreateForm && (
          <div className="card shadow mb-3">
            <div className="card-header">
              <h3 className="h5 mb-0">
                {editingPosition ? 'Edit Position' : 'Create New Position'}
              </h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-8">
                    <label htmlFor="namaPosisi" className="form-label">
                      Position Name
                    </label>
                    <input
                      type="text"
                      name="namaPosisi"
                      id="namaPosisi"
                      value={formData.namaPosisi}
                      onChange={handleInputChange}
                      required
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-12">
                    <label htmlFor="deskripsi" className="form-label">
                      Description
                    </label>
                    <textarea
                      id="deskripsi"
                      name="deskripsi"
                      rows={4}
                      value={formData.deskripsi}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-12">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        name="isActive"
                        id="isActive"
                        checked={formData.isActive}
                        onChange={handleInputChange}
                        className="form-check-input"
                      />
                      <label htmlFor="isActive" className="form-check-label">
                        Active Position
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-3 d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    {editingPosition ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="card shadow">
          <div className="table-responsive">
            <table className="table table-bordered table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Position Name</th>
                  <th scope="col">Description</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((position) => (
                  <tr key={position.id}>
                    <td className="align-middle">
                      <div className="fw-medium">{position.namaPosisi}</div>
                    </td>
                    <td className="align-middle">
                      <div className="text-muted" title={position.deskripsi || 'No description'}>
                        {position.deskripsi?.substring(0, 50) || 'No description'}{position.deskripsi && position.deskripsi.length > 50 ? '...' : ''}
                      </div>
                    </td>
                    <td className="align-middle">
                      <span className={`badge rounded-pill 
                        ${position.isActive ? 'bg-success' : 'bg-danger'}`}>
                        {position.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="align-middle text-end">
                      <button
                        onClick={() => startEditing(position)}
                        className="btn btn-primary btn-sm me-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(position.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
                  <p>Are you sure you want to delete this position?</p>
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