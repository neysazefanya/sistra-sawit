import React from 'react';
import PageHeader from '../components/PageHeader';
import { User, Lock, Bell } from 'lucide-react';

const Settings = () => {
  const userName = localStorage.getItem('userName') || 'Ibu Irdawati';
  const userEmail = localStorage.getItem('userEmail') || 'pemilik@kebun.com';

  return (
    <div>
      <PageHeader 
        title="Pengaturan" 
        subtitle="Kelola pengaturan akun Anda"
        breadcrumb="Settings"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Settings */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-2 rounded-lg bg-green-50 text-green-600 font-medium">
                <User size={16} className="inline mr-2" /> Profil
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                <Lock size={16} className="inline mr-2" /> Keamanan
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                <Bell size={16} className="inline mr-2" /> Notifikasi
              </button>
            </div>
          </div>
        </div>

        {/* Form Settings */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Informasi Profil</h3>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input 
                  type="text" 
                  defaultValue={userName} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  defaultValue={userEmail} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon</label>
                <input 
                  type="tel" 
                  defaultValue="0812-3456-7890" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;