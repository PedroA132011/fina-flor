import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Icon, Rose, wrap } from '@/components/ui'
import { nailPhotos } from '@/data/clinic'

export function NailCarousel() {
  const [active, setActive] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  const dialog = useRef<HTMLDialogElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  const openPhoto = (index: number) => {
    flushSync(() => setActive(index))
    dialog.current?.showModal()
  }

  const stepPhoto = (offset: number) =>
    setActive((current) => (current === null ? 0 : (current + offset + nailPhotos.length) % nailPhotos.length))

  const nudgeScroll = (direction: -1 | 1) => {
    flushSync(() => setPaused(true))
    scroller.current?.scrollBy({ left: direction * 240, behavior: 'smooth' })
  }

  const renderGroup = (clone: boolean) => (
    <div aria-hidden={clone || undefined} className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
      {nailPhotos.map(({ file, width, height, alt }, index) => (
        <button
          key={`${clone ? 'clone' : 'main'}-${file}`}
          type="button"
          tabIndex={clone ? -1 : undefined}
          onClick={() => openPhoto(index)}
          aria-label={clone ? undefined : `Ampliar foto: ${alt}`}
          className="group relative aspect-[4/4.4] w-[178px] shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-line bg-linen text-left shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[245px] md:w-[265px]"
        >
          {failed[file] ? (
            <div className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_center,#fdf8f2,#ecdbcd)] text-accent">
              <Rose className="h-12 w-11" />
            </div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}images/${file}`}
              alt={clone ? '' : alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              onError={() => setFailed((prev) => ({ ...prev, [file]: true }))}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
          <span aria-hidden="true" className="pointer-events-none absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-full bg-paper/90 text-accent opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Icon name="expand" className="size-4" />
          </span>
        </button>
      ))}
    </div>
  )

  const current = active === null ? null : nailPhotos[active]

  return (
    <>
      <div
        ref={scroller}
        className={`relative mt-8 py-2 ${paused ? 'overflow-x-auto' : 'overflow-hidden motion-reduce:overflow-x-auto'}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-paper to-transparent sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-paper to-transparent sm:block" />
        <div data-paused={paused || active !== null} className="carousel-track flex w-max motion-reduce:w-auto">
          {renderGroup(false)}
          <div className={paused ? 'hidden' : 'motion-reduce:hidden'}>{renderGroup(true)}</div>
        </div>
      </div>

      <div className={`${wrap} mt-4 flex items-center justify-center gap-2.5`}>
        <button type="button" aria-label="Rolar galeria para esquerda" onClick={() => nudgeScroll(-1)} className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line bg-paper text-ink hover:bg-linen sm:size-10">
          <Icon name="arrow" className="size-4 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => setPaused((state) => !state)}
          aria-pressed={paused}
          className="btn-trace inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-line bg-paper px-3.5 text-xs font-semibold text-copy hover:bg-linen sm:min-h-10 sm:text-sm"
        >
          <Icon name={paused ? 'play' : 'pause'} className="size-4 text-accent" />
          {paused ? 'Retomar carrossel' : 'Pausar carrossel'}
        </button>
        <button type="button" aria-label="Rolar galeria para direita" onClick={() => nudgeScroll(1)} className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line bg-paper text-ink hover:bg-linen sm:size-10">
          <Icon name="arrow" className="size-4" />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={current ? current.alt : 'Foto ampliada'}
        onClose={() => setActive(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') { event.preventDefault(); stepPhoto(-1) }
          if (event.key === 'ArrowRight') { event.preventDefault(); stepPhoto(1) }
        }}
        className="zoom-dialog m-auto max-h-[92dvh] w-[min(92vw,36rem)] overflow-visible bg-transparent p-0 text-paper focus:outline-none"
      >
        {current && active !== null && (
          <div className="relative flex flex-col items-center gap-3 motion-safe:animate-reveal">
            <button
              type="button"
              aria-label="Fechar foto ampliada"
              onClick={() => dialog.current?.close()}
              className="btn-trace btn-trace-light self-end grid size-9 cursor-pointer place-items-center rounded-lg border border-paper/35 bg-ink/80 text-paper hover:bg-ink sm:size-11"
            >
              <Icon name="close" className="size-4 sm:size-5" />
            </button>
            <div className="w-full overflow-hidden rounded-xl border border-paper/25 bg-linen shadow-2xl">
              <img
                src={`${import.meta.env.BASE_URL}images/${current.file}`}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="max-h-[72dvh] w-full bg-ink/90 object-contain"
              />
            </div>
            <div className="flex w-full items-center justify-between gap-3">
              <button
                type="button"
                aria-label="Foto anterior"
                onClick={() => stepPhoto(-1)}
                className="btn-trace btn-trace-light grid size-9 cursor-pointer place-items-center rounded-lg border border-paper/35 bg-ink/80 text-paper hover:bg-ink sm:size-11"
              >
                <Icon name="arrow" className="size-4 rotate-180 sm:size-5" />
              </button>
              <p aria-live="polite" className="rounded-full bg-ink/75 px-3.5 py-1 text-xs font-semibold text-paper sm:px-4 sm:py-1.5 sm:text-sm">
                {active + 1} de {nailPhotos.length}
              </p>
              <button
                type="button"
                aria-label="Próxima foto"
                onClick={() => stepPhoto(1)}
                className="btn-trace btn-trace-light grid size-9 cursor-pointer place-items-center rounded-lg border border-paper/35 bg-ink/80 text-paper hover:bg-ink sm:size-11"
              >
                <Icon name="arrow" className="size-4 sm:size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
