'use client';

import { useEffect, useState } from 'react';
import { Car, MessageSquare, Eye, TrendingUp, Palette, ScrollText } from 'lucide-react';
import Link from 'next/link';
import StatsCard from '@/components/admin/StatsCard';
import LoadingSpinner from '@/components/admin/LoadingSpinner';

// Simple chart component using CSS instead of recharts
const SimpleBarChart = ({ data }: { data: any[] }) => (
  <div className="space-y-2">
    {data.map((item, index) => (
      <div key={index} className="flex items-center gap-4">
        <span className="w-12 text-sm">{item.month}</span>
        <div className="flex-1 flex gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
            <div 
              className="bg-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(item.sales / 400) * 100}%` }}
            />
          </div>
          <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
            <div 
              className="bg-green-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(item.leads / 250) * 100}%` }}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const SimplePieChart = ({ data }: { data: any[] }) => (
  <div className="flex flex-col gap-2">
    {data.map((item, index) => (
      <div key={index} className="flex items-center gap-3">
        <div 
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="text-sm flex-1">{item.name}</span>
        <span className="text-sm font-semibold">{item.value}%</span>
      </div>
    ))}
  </div>
);

const mockChartData = [
  { month: 'Jan', sales: 400, leads: 240 },
  { month: 'Feb', sales: 300, leads: 221 },
  { month: 'Mar', sales: 200, leads: 229 },
  { month: 'Apr', sales: 278, leads: 200 },
  { month: 'May', sales: 189, leads: 220 },
  { month: 'Jun', sales: 239, leads: 250 },
];

const mockPieData = [
  { name: 'Baru', value: 35, color: '#3b82f6' },
  { name: 'Proses', value: 25, color: '#f97316' },
  { name: 'Selesai', value: 40, color: '#10b981' },
];

const mockRecentInquiries = [
  { id: 1, name: 'Budi Santoso', phone: '0812345678', type: 'TEST_DRIVE', status: 'NEW' },
  { id: 2, name: 'Siti Rahmawati', phone: '0813456789', type: 'FINANCING', status: 'PENDING' },
  { id: 3, name: 'Ahmad Wijaya', phone: '0814567890', type: 'GENERAL', status: 'COMPLETED' },
  { id: 4, name: 'Rina Kusuma', phone: '0815678901', type: 'SELL_CAR', status: 'NEW' },
  { id: 5, name: 'Dani Prabowo', phone: '0816789012', type: 'TEST_DRIVE', status: 'PENDING' },
];

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  const resourceCards = [
    {
      title: 'Brand Guide',
      description: 'Palet warna, tipografi, dan elemen logo terbaru.',
      href: '/admin/brand-guide',
      icon: <Palette size={20} />,
    },
    {
      title: 'Copy & Content',
      description: 'Hero copy, USP, dan pesan kunci tiap halaman.',
      href: '/admin/copy-content',
      icon: <ScrollText size={20} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">Selamat datang di admin panel CARIVA</p>
      </div>

      {/* Internal Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resourceCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start gap-3 bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">{card.icon}</div>
            <div>
              <h3 className="font-semibold text-slate-900">{card.title}</h3>
              <p className="text-sm text-slate-600">{card.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Mobil"
          value="127"
          icon={<Car size={24} />}
          trend={{ value: 12, label: 'dari bulan lalu', isPositive: true }}
        />
        <StatsCard
          title="Inquiry Baru"
          value="24"
          icon={<MessageSquare size={24} />}
          trend={{ value: 8, label: 'minggu ini', isPositive: true }}
        />
        <StatsCard
          title="Views Hari Ini"
          value="1.2K"
          icon={<Eye size={24} />}
          trend={{ value: 3, label: 'dari kemarin', isPositive: true }}
        />
        <StatsCard
          title="Conversion Rate"
          value="3.8%"
          icon={<TrendingUp size={24} />}
          trend={{ value: 0.5, label: 'dari rata-rata', isPositive: true }}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales & Leads Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Penjualan & Lead 6 Bulan Terakhir
          </h2>
          <div className="mb-4 flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span>Penjualan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span>Lead</span>
            </div>
          </div>
          <SimpleBarChart data={mockChartData} />
        </div>

        {/* Inquiry Status Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Status Inquiry
          </h2>
          <SimplePieChart data={mockPieData} />
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Inquiry Terbaru
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left px-4 py-3 font-semibold text-slate-700">
                  Nama
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">
                  Telepon
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">
                  Tipe
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {mockRecentInquiries.map((inquiry, idx) => (
                <tr
                  key={inquiry.id}
                  className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {inquiry.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{inquiry.phone}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                      {inquiry.type.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 text-xs rounded font-medium ${
                        inquiry.status === 'NEW'
                          ? 'bg-red-100 text-red-700'
                          : inquiry.status === 'PENDING'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {inquiry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
