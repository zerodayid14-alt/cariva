import React from 'react';

type Props = {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
};

export default function SEOHead({ title = 'CARIVA', description = 'Drive Your Dream, Trust CARIVA', image, url }: Props) {
  const fullTitle = title ? `${title} • CARIVA` : 'CARIVA';
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/public/icons/favicon.ico" />
    </>
  );
}
