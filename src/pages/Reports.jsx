import React from 'react';
import PageHeader from '../components/PageHeader';

const Reports = () => {
  return (
    <div>
      <PageHeader 
        title="Laporan" 
        subtitle="Lihat dan unduh laporan hasil panen"
        breadcrumb="Laporan"
      />
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <p className="text-gray-600">Halaman Laporan - Sedang dalam pengembangan</p>
      </div>
    </div>
  );
};

export default Reports;