import { useState, type ImgHTMLAttributes } from 'react'
import { imageOf } from '../data/products'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'id'> & { id: string; n?: number; eager?: boolean }

/** Responsive product photo with a shimmer until it has loaded. The parent sets the size. */
export default function Img({ id, n = 1, eager, sizes = '(min-width: 1024px) 25vw, 50vw', className = '', alt = '', ...rest }: Props) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      {...rest}
      src={imageOf(id, n)}
      srcSet={`${imageOf(id, n, true)} 480w, ${imageOf(id, n)} 1000w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      ref={(el) => { if (el?.complete) setLoaded(true) }}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`${loaded ? '' : 'skeleton'} ${className}`}
    />
  )
}
