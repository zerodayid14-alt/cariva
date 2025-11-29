'use client';

import { useState, useRef } from 'react';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onUpload: (files: File[]) => Promise<string[]>; // Returns array of image URLs
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number; // in MB
}

export default function ImageUploader({
  onUpload,
  multiple = true,
  maxFiles = 5,
  maxSize = 5,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [uploads, setUploads] = useState<{
    [key: string]: { url: string; loading: boolean; error?: string };
  }>({});
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((file) => {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} bukan file gambar`);
        return false;
      }
      if (file.size > maxSize * 1024 * 1024) {
        alert(`${file.name} terlalu besar (max ${maxSize}MB)`);
        return false;
      }
      return true;
    });

    if (multiple && files.length + validFiles.length > maxFiles) {
      alert(`Maksimal ${maxFiles} gambar`);
      return;
    }

    if (!multiple && validFiles.length > 0) {
      setFiles([validFiles[0]]);
    } else {
      setFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    const key = `file-${index}`;
    setUploads((prev) => {
      const newUploads = { ...prev };
      delete newUploads[key];
      return newUploads;
    });
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert('Pilih gambar terlebih dahulu');
      return;
    }

    setIsUploading(true);

    try {
      const urls = await onUpload(files);
      const newUploads: typeof uploads = {};
      urls.forEach((url, idx) => {
        newUploads[`file-${idx}`] = { url, loading: false };
      });
      setUploads(newUploads);
      setFiles([]);
    } catch (error: any) {
      alert('Gagal upload: ' + (error.message || 'Unknown error'));
    } finally {
      setIsUploading(false);
    }
  };

  const uploadedUrls = Object.values(uploads)
    .filter((u) => !u.loading && u.url)
    .map((u) => u.url);

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-blue-600 bg-blue-50'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400'
        }`}
      >
        <Upload className="mx-auto mb-3 text-slate-400" size={32} />
        <p className="font-medium text-slate-900 mb-1">
          Drag & drop gambar di sini
        </p>
        <p className="text-sm text-slate-600 mb-3">atau</p>
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Pilih Gambar
        </button>
        <p className="text-xs text-slate-500 mt-3">
          Max {maxSize}MB per file, {maxFiles} gambar max
        </p>
      </div>

      {/* Selected Files */}
      {files.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-slate-900">File yang dipilih:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {files.map((file, idx) => (
              <div key={idx} className="relative group">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`preview-${idx}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  onClick={() => removeFile(idx)}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
                <p className="text-xs text-slate-600 mt-1 truncate">{file.name}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium"
          >
            {isUploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={16} />
                Upload {files.length} Gambar
              </>
            )}
          </button>
        </div>
      )}

      {/* Uploaded Images */}
      {uploadedUrls.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-slate-900">Gambar yang diupload:</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {uploadedUrls.map((url, idx) => (
              <div key={idx} className="relative group">
                <img
                  src={url}
                  alt={`uploaded-${idx}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  onClick={() => {
                    const key = `file-${idx}`;
                    setUploads((prev) => {
                      const newUploads = { ...prev };
                      delete newUploads[key];
                      return newUploads;
                    });
                  }}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
