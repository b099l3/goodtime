'use client';

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image';

function contentfulLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('fm', 'webp');
  url.searchParams.set('q', String(quality ?? 75));
  return url.toString();
}

export default function CardImage({ src, alt, ...props }: ImageProps) {
  // Only bypass Next's optimizer for photos on the club's Contentful space.
  const useContentful =
    typeof src === 'string' &&
    src.startsWith('https://images.ctfassets.net/c8pl9nkqmru6/') &&
    /\.(jpe?g|png|webp)$/i.test(src);

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      loader={useContentful ? contentfulLoader : undefined}
    />
  );
}
