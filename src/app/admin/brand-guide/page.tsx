'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BUSINESS_NAME, BUSINESS_TAGLINE } from '@/lib/constants';

const BRAND_HERO_TAGLINE = 'Drive Your Dream, Trust Nanggroe Mobil';
const LOGO_SRC = '/images/logo-nanggroe.svg';

const colors = {
  primary: [
    { name: 'Primary Blue', hex: '#3b82f6', usage: 'Buttons, links, trust elements' },
    { name: 'Primary Hover', hex: '#2563eb', usage: 'Hover states' },
    { name: 'Primary Light', hex: '#dbeafe', usage: 'Backgrounds, badges' },
  ],
  secondary: [
    { name: 'Secondary Orange', hex: '#f97316', usage: 'CTAs, urgency, highlights' },
    { name: 'Secondary Hover', hex: '#ea580c', usage: 'Hover states' },
    { name: 'Secondary Light', hex: '#ffedd5', usage: 'Backgrounds' },
  ],
  success: [
    { name: 'Success Green', hex: '#10b981', usage: 'WhatsApp, success states' },
    { name: 'Success Hover', hex: '#059669', usage: 'Hover states' },
    { name: 'Success Light', hex: '#d1fae5', usage: 'Backgrounds' },
  ],
  neutral: [
    { name: 'Dark Gray', hex: '#1f2937', usage: 'Headings, primary text' },
    { name: 'Medium Gray', hex: '#6b7280', usage: 'Body text, secondary info' },
    { name: 'Light Gray', hex: '#f3f4f6', usage: 'Backgrounds, borders' },
    { name: 'White', hex: '#ffffff', usage: 'Cards, containers' },
  ],
};

const typography = [
  {
    name: 'Headings',
    font: 'Inter',
    weight: '700 (Bold)',
    usage: 'H1-H6, page titles',
    example: 'Drive Your Dream, Trust Nanggroe Mobil',
    size: 'H1: 48px, H2: 36px, H3: 28px',
  },
  {
    name: 'Body',
    font: 'Inter',
    weight: '400 (Regular)',
    usage: 'Paragraphs, descriptions',
    example: 'Mobil berkualitas dengan inspeksi 175 titik dan garansi 1 tahun.',
    size: '16px / 1.5 line-height',
  },
  {
    name: 'Buttons & CTAs',
    font: 'Inter',
    weight: '600 (Semibold)',
    usage: 'Buttons, links, labels',
    example: 'Chat WhatsApp',
    size: '14-16px',
  },
  {
    name: 'Price & Numbers',
    font: 'Inter',
    weight: '700 (Bold)',
    usage: 'Prices, statistics',
    example: 'Rp 235.000.000',
    size: '20-32px',
  },
];

const brandElements = [
  {
    title: 'Logo',
    items: [
      'Primary: "Nanggroe Mobil" in bold Inter font',
      'Icon: Stylized car silhouette + swoosh',
      'Colors: Primary blue with orange accent',
      'Minimum size: 120px width',
    ],
  },
  {
    title: 'Tagline',
    items: [
      '"Drive Your Dream, Trust Nanggroe Mobil"',
      `"${BUSINESS_TAGLINE}" for formal collateral`,
      'Placement: Below logo, hero sections',
    ],
  },
  {
    title: 'Value Props',
    items: [
      'Inspeksi 175 Titik ✓',
      'Garansi 1 Tahun ✓',
      'Harga Transparan ✓',
      'Proses 3 Hari ✓',
    ],
  },
];

export default function BrandGuidePage() {
  const [copiedColor, setCopiedColor] = useState('');

  const copyToClipboard = (text: string, label: string) => {
    if (typeof navigator === 'undefined') return;
    navigator.clipboard.writeText(text);
    setCopiedColor(label);
    setTimeout(() => setCopiedColor(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Branding Guide</p>
            <h1 className="text-4xl font-bold mb-2">{BUSINESS_NAME}</h1>
            <p className="text-xl text-blue-100">{BRAND_HERO_TAGLINE}</p>
            <div className="mt-6 flex flex-wrap gap-4">
              {['Inspeksi 175 Titik', 'Garansi 1 Tahun', 'Harga Transparan', 'Proses 3 Hari'].map((prop) => (
                <span key={prop} className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg text-sm">
                  ✓ {prop}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-6 self-stretch flex items-center justify-center">
            <Image src={LOGO_SRC} alt={`${BUSINESS_NAME} logo`} width={240} height={120} className="object-contain" />
          </div>
        </div>

        {/* Color Palette */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Color Palette</h2>

          {Object.entries(colors).map(([category, colorList]) => (
            <div key={category} className="mb-8 last:mb-0">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 capitalize">{category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {colorList.map((color) => (
                  <div key={color.hex} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="h-24 w-full" style={{ backgroundColor: color.hex }} />
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{color.name}</h4>
                        <button
                          onClick={() => copyToClipboard(color.hex, color.name)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                          title="Copy hex code"
                        >
                          {copiedColor === color.name ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-600" />
                          )}
                        </button>
                      </div>
                      <p className="text-sm font-mono text-gray-600 mb-2">{color.hex}</p>
                      <p className="text-xs text-gray-500">{color.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Typography */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Typography</h2>
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Primary Font:</strong> Inter (Google Fonts)
              <br />
              <strong>Fallback:</strong> system-ui, -apple-system, sans-serif
            </p>
          </div>

          <div className="space-y-6">
            {typography.map((typo) => (
              <div key={typo.name} className="border-b border-gray-200 pb-6 last:border-0">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{typo.name}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>
                        <strong>Font:</strong> {typo.font}
                      </p>
                      <p>
                        <strong>Weight:</strong> {typo.weight}
                      </p>
                      <p>
                        <strong>Size:</strong> {typo.size}
                      </p>
                      <p>
                        <strong>Usage:</strong> {typo.usage}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <p
                      className="text-gray-900"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight:
                          typo.name.includes('Headings') || typo.name.includes('Price')
                            ? 700
                            : typo.name.includes('Buttons')
                            ? 600
                            : 400,
                        fontSize: typo.name.includes('Headings') ? '24px' : typo.name.includes('Price') ? '24px' : '16px',
                      }}
                    >
                      {typo.example}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Elements */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Brand Elements</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {brandElements.map((element) => (
              <div key={element.title} className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{element.title}</h3>
                <ul className="space-y-2">
                  {element.items.map((item) => (
                    <li key={item} className="text-sm text-gray-600 flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Button Examples */}
        <div className="bg-white rounded-2xl p-8 mt-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Button Styles</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Primary Button
            </button>
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Secondary CTA
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Chat WhatsApp
            </button>
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg transition-colors">
              Outline Button
            </button>
            <button className="text-gray-700 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors">
              Ghost Button
            </button>
          </div>
        </div>

        {/* Content Guidelines */}
        <div className="bg-white rounded-2xl p-8 mt-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Content Guidelines</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Tone of Voice</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Professional yet approachable</li>
                <li>✓ Trustworthy and transparent</li>
                <li>✓ Clear and concise</li>
                <li>✓ Customer-focused</li>
                <li>✗ Avoid overly technical jargon</li>
                <li>✗ No aggressive sales language</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Messages</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Quality inspection (175 points)</li>
                <li>• 1-year warranty guarantee</li>
                <li>• Transparent pricing</li>
                <li>• Fast 3-day process</li>
                <li>• Trusted Banda Aceh marketplace</li>
                <li>• Easy financing options</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
