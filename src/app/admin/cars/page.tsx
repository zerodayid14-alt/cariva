'use client';

import { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import DataTable, { DataTableColumn } from '@/components/admin/DataTable';
import LoadingSpinner from '@/components/admin/LoadingSpinner';
import Link from 'next/link';

interface Car {
  id: string;
  brand: { name: string };
  model: string;
  variant?: string;
  year: number;
  price: number;
  mileage: number;
  stock: number;
  status: string;
}

export default function AdminCarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/cars?limit=100');
      const result = await res.json();
      if (result.success) {
        setCars(result.data);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (car: Car) => {
    // Navigate to edit page
    window.location.href = `/admin/cars/${car.id}/edit`;
  };

  const handleDelete = async (car: Car) => {
    if (!confirm(`Hapus ${car.brand.name} ${car.model}?`)) return;

    try {
      const res = await fetch(`/api/cars/${car.id}`, { method: 'DELETE' });
      if (res.ok) {
        setCars(cars.filter((c) => c.id !== car.id));
      } else {
        alert('Gagal menghapus mobil');
      }
    } catch (err) {
      alert('Terjadi kesalahan');
    }
  };

  const columns: DataTableColumn<Car>[] = [
    {
      key: 'brand',
      label: 'Brand',
      sortable: true,
      render: (value) => value?.name || '-',
    },
    {
      key: 'model',
      label: 'Model',
      sortable: true,
    },
    {
      key: 'year',
      label: 'Tahun',
      sortable: true,
    },
    {
      key: 'price',
      label: 'Harga',
      sortable: true,
      render: (value) => `Rp ${new Intl.NumberFormat('id-ID').format(value)}`,
    },
    {
      key: 'mileage',
      label: 'KM',
      render: (value) => `${new Intl.NumberFormat('id-ID').format(value)} KM`,
    },
    {
      key: 'stock',
      label: 'Stok',
      sortable: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Manajemen Mobil</h1>
          <p className="text-slate-600 mt-1">Kelola daftar mobil di inventori</p>
        </div>
        <Link
          href="/admin/cars/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus size={20} />
          Tambah Mobil
        </Link>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <DataTable
          data={cars}
          columns={columns}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="Belum ada mobil di inventori"
        />
      </div>
    </div>
  );
}
