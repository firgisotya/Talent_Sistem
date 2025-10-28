import React from 'react';

interface BiodataDetailPageProps {
  biodata: any;
  onBack: () => void;
}

export const BiodataDetailPage: React.FC<BiodataDetailPageProps> = ({ 
  biodata, 
  onBack 
}) => {
  if (!biodata) {
    return (
      <div className="container-fluid">
        <div className="py-3">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="card-title text-gray-900">
                Biodata Not Found
              </h3>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="py-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 text-gray-900">Biodata Details</h1>
          <button
            onClick={onBack}
            className="btn btn-outline-secondary"
          >
            Back to List
          </button>
        </div>
        
        <div className="card shadow">
          <div className="card-header">
            <h3 className="card-title mb-0 text-gray-900">
              Biodata Information - {biodata.id}
            </h3>
            <p className="card-text text-muted">
              Detailed information of the candidate.
            </p>
          </div>
          <div className="card-body">
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Position Applied For</label>
                <div className="form-control-plaintext">{biodata.posisiDilamar}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Full Name</label>
                <div className="form-control-plaintext">{biodata.nama}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">KTP Number</label>
                <div className="form-control-plaintext">{biodata.noKtp}</div>
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Place of Birth</label>
                <div className="form-control-plaintext">{biodata.tempatLahir}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Date of Birth</label>
                <div className="form-control-plaintext">{biodata.tanggalLahir}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Gender</label>
                <div className="form-control-plaintext">{biodata.jenisKelamin}</div>
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Religion</label>
                <div className="form-control-plaintext">{biodata.agama}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Blood Type</label>
                <div className="form-control-plaintext">{biodata.golonganDarah || 'N/A'}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Marital Status</label>
                <div className="form-control-plaintext">{biodata.status}</div>
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label fw-bold text-muted">KTP Address</label>
                <div className="form-control-plaintext">{biodata.alamatKtp}</div>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold text-muted">Current Address</label>
                <div className="form-control-plaintext">{biodata.alamatTinggal}</div>
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Email</label>
                <div className="form-control-plaintext">{biodata.email}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Phone Number</label>
                <div className="form-control-plaintext">{biodata.noTelp}</div>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold text-muted">Emergency Contact Name</label>
                <div className="form-control-plaintext">{biodata.kontakDaruratNama}</div>
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label fw-bold text-muted">Emergency Contact Relationship</label>
                <div className="form-control-plaintext">{biodata.kontakDaruratHubungan}</div>
              </div>
              <div className="col-md-3">
                <label className="form-label fw-bold text-muted">Willing to be Relocated</label>
                <div className="form-control-plaintext">{biodata.bersediaDitempatkan ? 'Yes' : 'No'}</div>
              </div>
              <div className="col-md-3">
                <label className="form-label fw-bold text-muted">Expected Salary</label>
                <div className="form-control-plaintext">
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(biodata.penghasilanDiharapkan)}
                </div>
              </div>
            </div>
            
            {biodata.pendidikan && biodata.pendidikan.length > 0 && (
              <>
                <h4 className="mt-4 mb-3">Education</h4>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Level</th>
                        <th>Institution</th>
                        <th>Major</th>
                        <th>Graduation Year</th>
                        <th>GPA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {biodata.pendidikan.map((edu: any, index: number) => (
                        <tr key={index}>
                          <td>{edu.jenjangPendidikan}</td>
                          <td>{edu.namaInstitusi}</td>
                          <td>{edu.jurusan || 'N/A'}</td>
                          <td>{edu.tahunLulus}</td>
                          <td>{edu.ipk || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            
            {biodata.pelatihan && biodata.pelatihan.length > 0 && (
              <>
                <h4 className="mt-4 mb-3">Training</h4>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Course Name</th>
                        <th>Year</th>
                        <th>Certificate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {biodata.pelatihan.map((train: any, index: number) => (
                        <tr key={index}>
                          <td>{train.namaKursus}</td>
                          <td>{train.tahun}</td>
                          <td>{train.sertifikat ? 'Yes' : 'No'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            
            {biodata.pekerjaan && biodata.pekerjaan.length > 0 && (
              <>
                <h4 className="mt-4 mb-3">Work Experience</h4>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Company</th>
                        <th>Position</th>
                        <th>Year</th>
                        <th>Last Salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {biodata.pekerjaan.map((exp: any, index: number) => (
                        <tr key={index}>
                          <td>{exp.namaPerusahaan}</td>
                          <td>{exp.posisiTerakhir}</td>
                          <td>{exp.tahun}</td>
                          <td>
                            {new Intl.NumberFormat('id-ID', {
                              style: 'currency',
                              currency: 'IDR',
                              minimumFractionDigits: 0
                            }).format(exp.pendapatanTerakhir)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            
            {biodata.skills && biodata.skills.length > 0 && (
              <>
                <h4 className="mt-4 mb-3">Skills</h4>
                <div className="d-flex flex-wrap gap-2">
                  {biodata.skills.map((skill: any, index: number) => (
                    <span key={index} className="badge bg-primary">
                      {skill.namaSkill}{skill.deskripsi ? ` - ${skill.deskripsi}` : ''}
                    </span>
                  ))}
                </div>
              </>
            )}
            
            {/* <div className="d-flex gap-3 mt-4">
              <button
                onClick={() => onApprove && onApprove(biodata.id)}
                className="btn btn-success"
              >
                Approve
              </button>
              <button
                onClick={() => onReject && onReject(biodata.id)}
                className="btn btn-warning"
              >
                Reject
              </button>
              <button
                onClick={() => onDelete && onDelete(biodata.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};