'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, Star } from 'lucide-react';
import DataTable, { DataTableColumn } from '@/components/admin/DataTable';
import LoadingSpinner from '@/components/admin/LoadingSpinner';

interface Review {
  id: string;
  carId: string;
  rating: number;
  title: string;
  comment: string;
  approved: boolean;
  createdAt: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterApproved, setFilterApproved] = useState<boolean | null>(null);

  useEffect(() => {
    fetchReviews();
  }, [filterApproved]);

  const fetchReviews = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/reviews?limit=100');
      const result = await res.json();
      if (result.success) {
        let filtered = result.data;
        if (filterApproved !== null) {
          filtered = filtered.filter((r: Review) => r.approved === filterApproved);
        }
        setReviews(filtered);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (review: Review) => {
    try {
      const res = await fetch(`/api/reviews/${review.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved: true }),
      });

      if (res.ok) {
        setReviews(
          reviews.map((r) =>
            r.id === review.id ? { ...r, approved: true } : r
          )
        );
      }
    } catch (err) {
      alert('Gagal approve review');
    }
  };

  const handleReject = async (review: Review) => {
    if (!confirm('Hapus review ini?')) return;

    try {
      const res = await fetch(`/api/reviews/${review.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setReviews(reviews.filter((r) => r.id !== review.id));
      }
    } catch (err) {
      alert('Gagal hapus review');
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
          />
        ))}
      </div>
    );
  };

  const columns: DataTableColumn<Review>[] = [
    {
      key: 'title',
      label: 'Judul Review',
      sortable: true,
    },
    {
      key: 'rating',
      label: 'Rating',
      render: (value) => renderStars(value),
    },
    {
      key: 'comment',
      label: 'Komentar',
      render: (value) => (
        <p className="text-sm text-slate-600 truncate max-w-xs">{value}</p>
      ),
    },
    {
      key: 'approved',
      label: 'Status',
      render: (value) => (
        <span
          className={`px-2 py-1 text-xs rounded font-medium ${
            value
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {value ? 'Approved' : 'Pending'}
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
        <h1 className="text-3xl font-bold text-slate-900">Review Mobil</h1>
        <p className="text-slate-600 mt-1">
          Kelola review dan rating dari pelanggan
        </p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setFilterApproved(null)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterApproved === null
              ? 'bg-blue-600 text-white'
              : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Semua ({reviews.length})
        </button>
        <button
          onClick={() => setFilterApproved(false)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterApproved === false
              ? 'bg-yellow-600 text-white'
              : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilterApproved(true)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterApproved === true
              ? 'bg-green-600 text-white'
              : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Approved
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Data Table with Custom Actions */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        {isLoading ? (
          <LoadingSpinner text="Loading reviews..." />
        ) : reviews.length === 0 ? (
          <div className="text-center py-8 text-slate-600">
            Belum ada review
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {review.title}
                    </h3>
                    <div className="mt-1">{renderStars(review.rating)}</div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded font-medium ${
                      review.approved
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {review.approved ? 'Approved' : 'Pending'}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-3">{review.comment}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {new Date(review.createdAt).toLocaleDateString('id-ID')}
                  </span>
                  <div className="flex gap-2">
                    {!review.approved && (
                      <button
                        onClick={() => handleApprove(review)}
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
                      >
                        Approve
                      </button>
                    )}
                    <button
                      onClick={() => handleReject(review)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
