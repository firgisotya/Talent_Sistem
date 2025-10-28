import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onNavigateToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ 
  onLogin, 
  onNavigateToRegister 
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onLogin(email, password);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow">
          <div className="card-body p-4 p-sm-5">
            <h2 className="card-title text-center mb-4">Sign in to your account</h2>
            <form className="needs-validation" onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="email-address" className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="email-address"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
                <div className="invalid-feedback">Please enter your email</div>
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                />
                <div className="invalid-feedback">Please enter your password</div>
              </div>
              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="remember-me"
                />
                <label className="form-check-label" htmlFor="remember-me">
                  Remember me
                </label>
              </div>
              <div className="d-grid">
                <button
                  className="btn btn-primary btn-lg"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Signing in...
                    </>
                  ) : 'Sign in'}
                </button>
              </div>
            </form>
            <div className="text-center mt-3">
              <a href="#" className="text-decoration-none">Forgot your password?</a>
            </div>
            <div className="text-center mt-4">
              <button
                className="btn btn-link text-decoration-none"
                onClick={onNavigateToRegister}
              >
                Don't have an account? Register here
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};