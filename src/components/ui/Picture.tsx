import manifest from '../../data/images.json'

export type ImageKey = keyof typeof manifest
interface Props {
  src: ImageKey; alt: string; sizes: string; className?: string; imgClass?: string
  priority?: boolean; position?: string; style?: React.CSSProperties
}
/** AVIF at several widths with a WebP fallback; the box holds its colour and ratio before the file arrives. */
export function Picture({ src, alt, sizes, className = '', imgClass = '', priority, position, style }: Props) {
  const m = manifest[src]
  return (
    <picture className={`block overflow-hidden ${className}`} style={{ backgroundColor: m.color, ...style }}>
      <source type="image/avif" sizes={sizes} srcSet={m.sizes.map((w) => `/images/${src}-${w}.avif ${w}w`).join(', ')} />
      <img src={`/images/${src}.webp`} alt={alt} width={m.w} height={m.h} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}
        decoding="async" className={`h-full w-full object-cover ${imgClass}`} style={position ? { objectPosition: position } : undefined} />
    </picture>
  )
}
