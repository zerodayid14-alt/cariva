'use client';

import { useMemo } from 'react';
import { BRANDS, BRAND_NAMES, CONDITION_OPTIONS, FUEL_TYPE_OPTIONS, PROVINCES, CITIES_BY_PROVINCE, TRANSMISSION_OPTIONS } from '@/lib/constants';
import { useCarFilters } from '@/hooks/useCarFilters';
import { formatNumber } from '@/lib/formatting';

const PRICE_STEPS = [100_000_000, 200_000_000, 300_000_000, 500_000_000];
const YEAR_RANGE = { min: 2015, max: new Date().getFullYear() + 1 };

export default function FilterSidebar() {
  const { filters, updateFilters, resetFilters } = useCarFilters();

  const selectedProvince = filters.province || '';
  const cityOptions = selectedProvince ? (CITIES_BY_PROVINCE as any)[selectedProvince] || [] : [];

  const handleBrandToggle = (brand: string) => {
    const current = filters.brands || [];
    const exists = current.includes(brand);
    const next = exists ? current.filter((b) => b !== brand) : [...current, brand];
    updateFilters({ brands: next });
  };

  const handleInputNumber = (key: 'minPrice' | 'maxPrice' | 'minYear' | 'maxYear', value: string) => {
    const parsed = value ? Number(value) : undefined;
    updateFilters({ [key]: parsed } as any);
  };

  const activeBrandSearchList = useMemo(() => Object.values(BRAND_NAMES).slice(0, 12), []);

  return (
    <aside className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Filter Mobil</h2>
          <p className="text-xs text-slate-500">Filter berdasarkan preferensi Anda</p>
        </div>
        <button
          onClick={resetFilters}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Reset
        </button>
      </header>

      <section className="space-y-3">
        <label className="block text-sm font-semibold text-slate-900">Cari Merek / Model</label>
        <input
          type="text"
          placeholder="Contoh: Fortuner"
          defaultValue={filters.search}
          onBlur={(e) => updateFilters({ search: e.target.value || undefined })}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </section>

      <section className="space-y-3">
        <label className="block text-sm font-semibold text-slate-900">Merek</label>
        <div className="grid grid-cols-2 gap-2">
          {activeBrandSearchList.map((brand) => (
            <label key={brand} className="inline-flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                checked={filters.brands?.includes(brand) || false}
                onChange={() => handleBrandToggle(brand)}
              />
              {brand}
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <label className="block text-sm font-semibold text-slate-900">Harga (Rp)</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            inputMode="numeric"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={(e) => handleInputNumber('minPrice', e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={(e) => handleInputNumber('maxPrice', e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {PRICE_STEPS.map((price) => (
            <button
              key={price}
              onClick={() => updateFilters({ maxPrice: price })}
              className={`px-3 py-1 rounded-full border text-xs ${
                filters.maxPrice === price
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              ≤ {formatNumber(price)}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <label className="block text-sm font-semibold text-slate-900">Tahun</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder={YEAR_RANGE.min.toString()}
            value={filters.minYear ?? ''}
            onChange={(e) => handleInputNumber('minYear', e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder={YEAR_RANGE.max.toString()}
            value={filters.maxYear ?? ''}
            onChange={(e) => handleInputNumber('maxYear', e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </section>

      <section className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Transmisi</p>
        <div className="flex flex-wrap gap-2">
          {TRANSMISSION_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilters({ transmission: [option.value] })}
              className={`px-3 py-1 rounded-full border text-xs ${
                filters.transmission?.includes(option.value)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Bahan Bakar</p>
        <div className="flex flex-wrap gap-2">
          {FUEL_TYPE_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilters({ fuelType: [option.value] })}
              className={`px-3 py-1 rounded-full border text-xs ${
                filters.fuelType?.includes(option.value)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Kondisi</p>
        <div className="flex gap-2">
          {CONDITION_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => updateFilters({ condition: [option.value] })}
              className={`px-3 py-1 rounded-full border text-xs ${
                filters.condition?.includes(option.value)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Lokasi</p>
        <select
          value={selectedProvince}
          onChange={(e) => updateFilters({ province: e.target.value || undefined, city: undefined })}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          <option value="">Pilih Provinsi</option>
          {PROVINCES.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>
        <select
          value={filters.city || ''}
          onChange={(e) => updateFilters({ city: e.target.value || undefined })}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          disabled={!selectedProvince}
        >
          <option value="">Pilih Kota</option>
          {cityOptions.map((city: string) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </section>
    </aside>
  );
}
