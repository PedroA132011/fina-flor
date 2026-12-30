import { useState, type ReactNode } from 'react'
import { photos, type PhotoName } from '@/data/clinic'

const photoUrl = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`
const heroSet = `${import.meta.env.BASE_URL}images/hero-640.webp 640w, ${import.meta.env.BASE_URL}images/hero-1024.webp 1024w, ${photoUrl('hero')} 1536w`

const icons = {
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  down: <path d="M12 4v15m-5-5 5 5 5-5" />,
  spark: <><path d="M12 2c0 6-4 10-9 10 5 0 9 4 9 10 0-6 4-10 9-10-5 0-9-4-9-10Z" /><path d="M20 2v4m-2-2h4" /></>,
  shield: <><path d="m12 22 2.5-1.5a13 13 0 0 0 6-11V6L12 2 3.5 6v3.5a13 13 0 0 0 6 11L12 22Z" /><path d="m8 12 2.5 2.5L16 9" /></>,
  heart: <path d="M20.7 5.8a5 5 0 0 0-7.1 0L12 7.4l-1.6-1.6a5 5 0 0 0-7.1 7L12 21l8.7-8.2a5 5 0 0 0 0-7Z" />,
  tech: <><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" /><circle cx="12" cy="12" r="6" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.6h.01" /></>,
  whatsapp: <><path d="M20.5 17.2A9 9 0 1 0 4 16.5L3 21l4.6-1.2a9 9 0 0 0 12.9-2.6Z" /><path d="M8.3 7.6c.5-.7 1.1-.5 1.3.1l.7 1.6c.2.4-.3.9-.6 1.2.7 1.6 1.7 2.6 3.4 3.3.3-.3.7-1 1.1-1l1.9.9c.6.3.2 1.4-.2 1.8-1.8 1.8-5.6-.9-7-2.6-1.2-1.6-1.8-3.7-.6-5.3Z" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M5 12h14M12 5v14" />,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5v14l11-7Z" />,
}

export type IconName = keyof typeof icons

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const defaultSize = name === 'whatsapp' || name === 'instagram' ? 'size-4' : 'size-5'
  const sized = className && /\bsize-/.test(className) ? className : `${defaultSize} ${className ?? ''}`.trim()
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={sized}>
      {icons[name]}
    </svg>
  )
}

export function Rose({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 56 65" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 62c-2-11-1-21 2-32M28 49C17 47 11 42 9 34c9 1 15 6 19 15Zm0 6c8-9 15-13 23-12-3 8-11 12-23 12Z" />
      <path d="M30 33C19 32 10 24 9 17c-1-5 4-7 9-5C17 5 24 2 31 6c7-3 17 1 18 8 2 8-7 17-19 19Z" />
      <path d="M30 33c-6-4-11-11-12-21m12 21c8-5 13-12 13-18m-18 7c-5-4-4-11 1-13 5-2 11 3 10 7 0 5-7 5-9 1-1-3 2-4 4-2m-6 7c4 4 11 5 15 1" />
    </svg>
  )
}

export function Brand() {
  return (
    <a href="#inicio" aria-label="Fina Flor Estética Avançada — início" className="inline-flex min-h-10 shrink-0 items-center gap-2 text-accent sm:min-h-11 sm:gap-2.5">
      <Rose className="h-9 w-8 sm:h-11 sm:w-10" />
      <span>
        <span className="block font-display text-[25px] leading-[.85] tracking-[-.04em] text-ink sm:text-[31px]">Fina Flor</span>
        <span className="mt-1 block text-[11px] leading-none sm:mt-1.5 sm:text-xs">Estética Avançada</span>
      </span>
    </a>
  )
}

export const primary = 'btn-trace btn-trace-light inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent bg-accent px-4 py-2 text-[13px] font-semibold text-white transition-[scale,background-color,box-shadow] hover:bg-ink hover:shadow-md motion-safe:active:scale-[.98] sm:min-h-12 sm:gap-3 sm:px-6 sm:py-3 sm:text-sm'
export const outline = 'btn-trace inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-accent/60 px-4 py-2 text-[13px] font-semibold text-ink transition-[scale,background-color,box-shadow] hover:bg-paper hover:shadow-sm motion-safe:active:scale-[.98] sm:min-h-12 sm:gap-3 sm:px-6 sm:py-3 sm:text-sm'
export const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-14'
export const section = 'scroll-mt-24 py-12 sm:py-16 md:py-22'

export function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.16em] text-accent sm:text-sm">
      <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
      {children}
    </span>
  )
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[.96] tracking-[-.035em]">{children}</h2>
}

export function Photo({ name, alt, className, position, eager = false, sizes }: { name: PhotoName; alt: string; className?: string; position?: string; eager?: boolean; sizes?: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [retry, setRetry] = useState(false)
  return (
    <div className={`${className ?? ''} relative isolate overflow-hidden bg-linen`}>
      {state !== 'ready' && (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#fdf8f2,#ecdbcd)] text-accent" role={state === 'failed' && alt ? 'img' : undefined} aria-label={state === 'failed' && alt ? `${alt} — imagem indisponível` : undefined} aria-hidden={state === 'loading' || !alt}>
          <Rose className="h-12 w-11" />
        </div>
      )}
      {state !== 'failed' && (
        <img
          key={String(retry)}
          src={photoUrl(name)}
          srcSet={name === 'hero' && !retry ? heroSet : undefined}
          sizes={sizes}
          width={photos[name][0]}
          height={photos[name][1]}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          onLoad={() => setState('ready')}
          onError={() => { if (name === 'hero' && !retry) setRetry(true); else setState('failed') }}
          className={`absolute inset-0 size-full object-cover ${eager ? '' : 'transition-opacity duration-300'} ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  )
}
