import React from 'react';
import PageHeader from '../components/PageHeader';

const Profile = () => {
  const userName = localStorage.getItem('userName') || 'Ibu Irdawati';
  const userEmail = localStorage.getItem('userEmail') || 'pemilik@kebun.com';

  return (
    <div>
      <PageHeader 
        title="Profil Saya" 
        subtitle="Informasi akun Anda"
        breadcrumb="Profile"
      />
      
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            IB
          </div>
          <div>
            <h2 className="text-xl font-semibold">{userName}</h2>
            <p className="text-gray-500">{userEmail}</p>
            <span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
              Pemilik Kebun
            </span>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3">Informasi Detail</h3>
          <div className="space-y-2 text-sm">
            <div className="flex">
              <span className="w-32 text-gray-500">Nama Lengkap</span>
              <span>: {userName}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-500">Email</span>
              <span>: {userEmail}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-500">Role</span>
              <span>: Pemilik Kebun</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-500">Bergabung Sejak</span>
              <span>: 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;