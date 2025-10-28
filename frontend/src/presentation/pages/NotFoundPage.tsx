import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="container text-center" style={{ marginTop: '100px' }}>
      <h1 className="display-1">404</h1>
      <h2>Halaman Tidak Ditemukan</h2>
      <p className="text-muted mb-4">
        Maaf, halaman yang Anda cari tidak tersedia.
      </p>
      <Link to="/" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </div>
  );
};