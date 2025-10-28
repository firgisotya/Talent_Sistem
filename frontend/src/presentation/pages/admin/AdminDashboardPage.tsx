import React from 'react';

export const AdminDashboardPage: React.FC = () => {
  return (
    <div className="container-fluid">
      <div className="py-3">
        <h1 className="h3 mb-4">Admin Dashboard</h1>
        
        <div className="row">
          <div className="col-12">
            <div className="card shadow mb-4">
              <div className="card-body text-center py-5">
                <i className="fas fa-tachometer-alt fa-3x text-gray-400 mb-3"></i>
                <h4 className="text-gray-600">Welcome to Admin Dashboard</h4>
                <p className="text-gray-500">
                  Use the navigation menu to access different sections of the admin panel.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="card shadow mb-4">
              <div className="card-header py-3">
                <h6 className="m-0 font-weight-bold text-primary">Quick Links</h6>
              </div>
              <div className="card-body">
                <div className="list-group">
                  <a href="/admin/biodata" className="list-group-item list-group-item-action">
                    <i className="fas fa-file-alt me-2 text-primary"></i> Manage Biodata
                  </a>
                  <a href="/admin/positions" className="list-group-item list-group-item-action">
                    <i className="fas fa-briefcase me-2 text-success"></i> Manage Positions
                  </a>
                  <a href="/admin/statistics" className="list-group-item list-group-item-action">
                    <i className="fas fa-chart-bar me-2 text-info"></i> View Statistics
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="card shadow mb-4">
              <div className="card-header py-3">
                <h6 className="m-0 font-weight-bold text-primary">Recent Activity</h6>
              </div>
              <div className="card-body">
                <div className="list-group list-group-flush">
                  <div className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h5 className="mb-1">New User Registered</h5>
                      <small>2 hours ago</small>
                    </div>
                    <p className="mb-1">John Doe registered for an account</p>
                  </div>
                  <div className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h5 className="mb-1">New Biodata Created</h5>
                      <small>1 day ago</small>
                    </div>
                    <p className="mb-1">Jane Smith created a new biodata profile</p>
                  </div>
                  <div className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h5 className="mb-1">Position Updated</h5>
                      <small>2 days ago</small>
                    </div>
                    <p className="mb-1">Software Engineer position updated</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};