'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, Filter } from 'lucide-react';
import DataTable, { DataTableColumn } from '@/components/admin/DataTable';
import LoadingSpinner from '@/components/admin/LoadingSpinner';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  status: string;
  message?: string;
  createdAt: string;
}

const statusOptions = ['NEW', 'PENDING', 'COMPLETED', 'REJECTED'];
const typeOptions = ['GENERAL', 'TEST_DRIVE', 'FINANCING', 'SELL_CAR'];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [updateStatus, setUpdateStatus] = useState('');

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  const fetchInquiries = async () => {
    try {
      setIsLoading(true);
      const url = new URL('/api/admin/inquiries', window.location.origin);
      if (statusFilter) url.searchParams.set('status', statusFilter);
      url.searchParams.set('limit', '100');

      const res = await fetch(url.toString());
      const result = await res.json();
      if (result.success) {
        setInquiries(result.data);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedInquiry || !updateStatus) return;

    try {
      const res = await fetch(`/api/admin/inquiries/${selectedInquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: updateStatus }),
      });

      if (res.ok) {
        setInquiries(
          inquiries.map((i) =>
            i.id === selectedInquiry.id ? { ...i, status: updateStatus } : i
          )
        );
        setSelectedInquiry(null);
        setUpdateStatus('');
      }
    } catch (err) {
      alert('Gagal update status');
    }
  };

  const columns: DataTableColumn<Inquiry>[] = [
    {
      key: 'name',
      label: 'Nama',
      sortable: true,
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
    },
    {
      key: 'phone',
      label: 'Telepon',
    },
    {
      key: 'type',
      label: 'Tipe',
      render: (value) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span
          className={`px-2 py-1 text-xs rounded font-medium ${
            value === 'NEW'
              ? 'bg-red-100 text-red-700'
              : value === 'PENDING'
              ? 'bg-yellow-100 text-yellow-700'
              : value === 'COMPLETED'
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Tanggal',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('id-ID'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Inquiry & Lead</h1>
        <p className="text-slate-600 mt-1">Kelola pertanyaan dan lead dari pelanggan</p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <Filter size={20} className="text-slate-600" />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg bg-white"
        >
          <option value="">Semua Status</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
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
          data={inquiries}
          columns={columns}
          isLoading={isLoading}
          onEdit={(inquiry) => {
            setSelectedInquiry(inquiry);
            setUpdateStatus(inquiry.status);
          }}
          emptyMessage="Belum ada inquiry"
        />
      </div>

      {/* Modal Detail */}
      {selectedInquiry && (
        <dialog className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 border-0 rounded-lg backdrop:bg-black/50" open>
          <div className="bg-white rounded-lg max-w-md w-full space-y-4">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">
                {selectedInquiry.name}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{selectedInquiry.email}</p>
            </div>

            <div className="px-6 space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-700">Tipe</label>
                <p className="text-slate-900">{selectedInquiry.type}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Telepon</label>
                <p className="text-slate-900">{selectedInquiry.phone}</p>
              </div>
              {selectedInquiry.message && (
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Pesan
                  </label>
                  <p className="text-slate-900">{selectedInquiry.message}</p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Update Status
                </label>
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="px-6 pb-6 flex gap-2">
              <button
                onClick={handleStatusUpdate}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Simpan
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="flex-1 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
