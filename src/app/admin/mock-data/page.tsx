'use client';

import { useEffect, useState } from 'react';
import { Loader2, RefreshCw, Save } from 'lucide-react';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export default function AdminMockDataPage() {
  const [jsonText, setJsonText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/mock-data');
      const payload: ApiResponse<any> = await res.json();
      if (payload.success && payload.data) {
        setJsonText(JSON.stringify(payload.data, null, 2));
      } else {
        setError(payload.message || 'Gagal mengambil data');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    setSuccess('');
    try {
      const parsed = JSON.parse(jsonText);
      const res = await fetch('/api/mock-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });
      const payload: ApiResponse<null> = await res.json();
      if (payload.success) {
        setSuccess('Dataset berhasil disimpan.');
      } else {
        setError(payload.message || 'Gagal menyimpan data');
      }
    } catch (err: any) {
      setError(err.message || 'JSON tidak valid atau terjadi kesalahan.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Mock Data Editor</h1>
        <p className="text-slate-500 mt-1">Edit "data/car_data.json" langsung dari dashboard admin.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={loadData}
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Muat Ulang
        </button>
        <button
          onClick={handleSave}
          disabled={isSaving || !jsonText}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Simpan Perubahan
        </button>
      </div>

      {error && <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>}
      {success && <div className="p-4 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm">{success}</div>}

      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        className="w-full min-h-[500px] font-mono text-sm p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-200"
        spellCheck={false}
      />
    </div>
  );
}
