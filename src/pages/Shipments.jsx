import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { Eye, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Shipments = () => {
  const navigate = useNavigate();

  // Data pengiriman (bisa diambil dari API nantinya)
  const shipments = [
    { 
      id: 1, 
      plate: 'BM 1234 AB', 
      block: 'Blok A - Timur', 
      weight: '8,250 kg', 
      status: 'Completed', 
      statusIcon: <CheckCircle size={14} />,
      statusColor: 'text-green-600 bg-green-50',
      time: '2 jam lalu', 
      worker: 'Pak Untung' 
    },
    { 
      id: 2, 
      plate: 'BM 5678 CD', 
      block: 'Blok B - Barat', 
      weight: '7,630 kg', 
      status: 'In Progress', 
      statusIcon: <Clock size={14} />,
      statusColor: 'text-yellow-600 bg-yellow-50',
      time: '1 jam lalu', 
      worker: 'Jono' 
    },
    { 
      id: 3, 
      plate: 'BM 9012 EF', 
      block: 'Blok C - Selatan', 
      weight: '7,100 kg', 
      status: 'Pending', 
      statusIcon: <AlertCircle size={14} />,
      statusColor: 'text-orange-600 bg-orange-50',
      time: '30 menit lalu', 
      worker: 'Rudi' 
    },
    { 
      id: 4, 
      plate: 'BM 3456 GH', 
      block: 'Blok A - Timur', 
      weight: '8,920 kg', 
      status: 'Completed', 
      statusIcon: <CheckCircle size={14} />,
      statusColor: 'text-green-600 bg-green-50',
      time: '5 jam lalu', 
      worker: 'Pak Untung' 
    },
  ];

  // Statistik ringkasan
  const stats = [
    { label: 'Total Pengiriman', value: '24', change: '+3 hari ini', color: 'text-blue-600' },
    { label: 'Dalam Perjalanan', value: '3', change: '2 di RAM', color: 'text-yellow-600' },
    { label: 'Total Tonase', value: '187.5', unit: 'ton', change: '+12.5', color: 'text-green-600' },
  ];

  return (
    <div>
      <PageHeader 
        title="Pengiriman" 
        subtitle="Kelola dan pantau semua pengiriman kelapa sawit"
        breadcrumb="Pengiriman"
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm p-5 border">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">
              {stat.value}{stat.unit || ''}
            </p>
            <p className={`text-sm ${stat.color}`}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Tabel Pengiriman */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h3 className="font-semibold text-gray-800">Daftar Pengiriman</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Plat Mobil</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Blok Lahan</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Berat</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Pekerja</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Waktu</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50">
                  <td className="p-4 text-sm flex items-center gap-2">
                    <Truck size={16} className="text-gray-400" />
                    {shipment.plate}
                  </td>
                  <td className="p-4 text-sm">{shipment.block}</td>
                  <td className="p-4 text-sm font-medium">{shipment.weight}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${shipment.statusColor}`}>
                      {shipment.statusIcon} {shipment.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm">{shipment.worker}</td>
                  <td className="p-4 text-sm text-gray-500">{shipment.time}</td>
                  <td className="p-4">
                    <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tombol Kembali */}
      <div className="mt-6">
        <button 
          onClick={() => navigate('/')}
          className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1"
        >
          ← Kembali ke Dashboard
        </button>
      </div>
    </div>
  );
};

export default Shipments;