import React from 'react';

export const DashboardPage: React.FC = () => {
  return (
    <div className="container-fluid">
      <div className="py-3">
        <h1 className="h3 mb-4">Dashboard</h1>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-left-primary shadow h-100 py-2">
              <div className="card-body">
                <div className="row no-gutters align-items-center">
                  <div className="col mr-2">
                    <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">Profile</div>
                    <div className="h5 mb-0 font-weight-bold text-gray-800">Complete</div>
                  </div>
                  <div className="col-auto">
                    <i className="fas fa-user fa-2x text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-left-success shadow h-100 py-2">
              <div className="card-body">
                <div className="row no-gutters align-items-center">
                  <div className="col mr-2">
                    <div className="text-xs font-weight-bold text-success text-uppercase mb-1">Biodata</div>
                    <div className="h5 mb-0 font-weight-bold text-gray-800">Created</div>
                  </div>
                  <div className="col-auto">
                    <i className="fas fa-file-alt fa-2x text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-left-info shadow h-100 py-2">
              <div className="card-body">
                <div className="row no-gutters align-items-center">
                  <div className="col mr-2">
                    <div className="text-xs font-weight-bold text-info text-uppercase mb-1">Applications</div>
                    <div className="h5 mb-0 font-weight-bold text-gray-800">3</div>
                  </div>
                  <div className="col-auto">
                    <i className="fas fa-clipboard-list fa-2x text-gray-300"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h2 className="h5 mb-3">Recent Activity</h2>
          <div className="card shadow mb-4">
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">Biodata Updated</h5>
                    <small>2 days ago</small>
                  </div>
                  <p className="mb-1">Successfully updated personal information</p>
                  <small className="text-muted">Status: Completed</small>
                </div>
                <div className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">Application Submitted</h5>
                    <small>1 week ago</small>
                  </div>
                  <p className="mb-1">Applied for Senior Developer position</p>
                  <small className="text-muted">Status: Under Review</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};