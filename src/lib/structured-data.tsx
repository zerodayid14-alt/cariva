// Structured Data (JSON-LD) for SEO optimization

import { InventoryCar } from './data-service';

export interface StructuredDataProps {
  type: 'WebSite' | 'Organization' | 'Product' | 'Vehicle' | 'BreadcrumbList' | 'SearchResultsPage';
  data?: any;
  url?: string;
  cars?: InventoryCar[];
  breadcrumbs?: { name: string; url: string }[];
}

// React component for structured data
export function StructuredData({ data }: { data: string }) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: data }}
    />
  );
}

// Helper functions for common structured data
export const StructuredDataHelpers = {
  // Organization data for all pages
  organization: () => generateStructuredData({ type: 'Organization' }),
  
  // Website data
  website: () => generateStructuredData({ type: 'WebSite' }),
  
  // Product data for car pages
  product: (car: InventoryCar) => generateStructuredData({ type: 'Product', data: car }),
  
  // Breadcrumb data
  breadcrumbs: (breadcrumbs: { name: string; url: string }[]) => 
    generateStructuredData({ type: 'BreadcrumbList', data: breadcrumbs })
};

// Generate structured data JSON
function generateStructuredData({ type, data }: { type: string; data?: any }): string {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data
  };
  
  return JSON.stringify(baseData, null, 2);
}
