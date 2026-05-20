import React from 'react';
import PageHeader from '../components/PageHeader';

const Blocks = () => {
  return (
    <div>
      <PageHeader 
        title="Blok Lahan" 
        subtitle="Kelola data blok lahan perkebunan"
        breadcrumb="Blok Lahan"
      />
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <p className="text-gray-600">Halaman Blok Lahan - Sedang dalam pengembangan</p>
      </div>
    </div>
  );
};

export default Blocks;