import React from 'react';
import PageHeader from '../components/PageHeader';

const About = () => {
  return (
    <div>
      <PageHeader 
        title="Tentang Aplikasi" 
        subtitle="Informasi tentang SISTRA-SAWIT"
        breadcrumb="About"
      />
      
      <div className="bg-white rounded-xl shadow-sm p-6 border">
        <h2 className="text-xl font-semibold mb-4">SISTRA-SAWIT</h2>
        <p className="text-gray-600 mb-3">
          Sistem Informasi Transparansi Hasil Panen Kelapa Sawit adalah aplikasi 
          yang dirancang untuk menciptakan sistem pemantauan hasil produksi 
          perkebunan yang transparan dan akuntabel.
        </p>
        <p className="text-gray-600">
          Aplikasi ini dikembangkan oleh Politeknik Caltex Riau sebagai solusi 
          atas kendala ketidaksesuaian data antara laporan lapangan dengan 
          hasil penimbangan aktual di RAM.
        </p>
        
        <div className="mt-6 pt-4 border-t">
          <h3 className="font-semibold mb-2">Fitur Unggulan:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Validasi dan Komparasi Data</li>
            <li>Dokumentasi Bukti Otentik (Foto Nota)</li>
            <li>Dashboard Monitoring Real-Time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;