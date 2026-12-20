import images from '@/lib/home-images.generated.json';

type HomeImageProps = {
  src: keyof typeof images;
  alt: string;
  className: string;
  sizes?: string;
  priority?: boolean;
};

export default function HomeImage({
  src,
  alt,
  className,
  sizes = '100vw',
  priority = false,
}: HomeImageProps) {
  return (
    // The build has already optimised every candidate. Serve it as a static file.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      className={`absolute inset-0 h-full w-full ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      sizes={sizes}
      {...images[src]}
    />
  );
}
