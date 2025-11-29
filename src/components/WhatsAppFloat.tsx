'use client';

import { MessageCircle } from 'lucide-react';

/**
 * WhatsApp Floating Button Component
 * Fixed floating button positioned at bottom-right with bounce animation
 * Opens WhatsApp conversation with predefined message
 */
export default function WhatsAppFloat() {
  const phone = '6281234567890';
  const text = encodeURIComponent('Halo CARIVA, saya tertarik dengan mobil ini.');

  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed right-4 bottom-6 md:right-6 md:bottom-8 z-40 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 animate-bounce"
      style={{
        animation: 'bounce 2s infinite',
      }}
    >
      <MessageCircle size={28} fill="currentColor" />
      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </a>
  );
}
