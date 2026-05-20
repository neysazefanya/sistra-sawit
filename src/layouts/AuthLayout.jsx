import React from 'react';
import { Leaf } from 'lucide-react';

const AuthLayout = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-gradient-to-br from-green-600 to-green-500 rounded-xl mb-4 shadow-lg">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent">
            SISTRA-SAWIT
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Sistem Informasi Transparansi Hasil Panen
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          {title && <h2 className="text-xl font-bold text-gray-800 mb-6">{title}</h2>}
          {children}
        </div>
      </div>
    </div>
  );
};
export default AuthLayout;