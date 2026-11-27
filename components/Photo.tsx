/** Responsive WebP image from public/img (relative path so the static export works from any base URL). */
export default function Photo({ name, alt, sizes = '100vw', className = '', priority = false }: { name: string; alt: string; sizes?: string; className?: string; priority?: boolean }) {
  return (
    <img
      src={`img/${name}-sm.webp`}
      srcSet={`img/${name}-sm.webp 800w, img/${name}-lg.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}
