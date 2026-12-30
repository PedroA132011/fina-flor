import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Icon, Photo } from '@/components/ui'
import { gallery } from '@/data/clinic'

export function ResultsGallery() {
  const [split, setSplit] = useState(50)
  const [slide, setSlide] = useState(0)
  const [dragging, setDragging] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const changeSlide = (offset: number) => setSlide((current) => (current + offset + gallery.length) % gallery.length)

  const updateFromPointer = (clientX: number) => {
    const box = stage.current?.getBoundingClientRect()
    if (!box || !box.width) return
    const pct = Math.round(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)))
    setSplit(pct)
  }

  return (
    <>
      <figure>
        <div
          ref={stage}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            setDragging(true)
            updateFromPointer(event.clientX)
          }}
          onPointerMove={(event) => { if (dragging) updateFromPointer(event.clientX) }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="relative isolate aspect-[1.36] touch-none select-none overflow-hidden rounded-lg border border-line bg-linen cursor-ew-resize"
        >
          {gallery.map(({ image, label }, index) => (
            <div key={image} className="absolute inset-0" style={index === 0 ? { clipPath: `inset(0 ${100 - split}% 0 0)` } : undefined}>
              <Photo name={image} alt={`${label} da harmonização labial`} className="size-full" />
            </div>
          )).reverse()}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-paper shadow-[0_0_0_1px_#30201980]" style={{ left: `${split}%` }}>
            <span className="absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent/60 bg-paper text-[10px] font-bold tracking-tighter text-accent shadow-md">◄►</span>
          </div>
          <span className="pointer-events-none absolute left-3 top-3 rounded bg-paper/95 px-2.5 py-1 text-xs font-semibold sm:px-3 sm:py-1.5 sm:text-sm">Antes</span>
          <span className="pointer-events-none absolute right-3 top-3 rounded bg-paper/95 px-2.5 py-1 text-xs font-semibold sm:px-3 sm:py-1.5 sm:text-sm">Depois</span>
        </div>
        <label className="mt-4 block text-xs font-semibold text-copy sm:text-sm" htmlFor="comparacao-labial">Arraste sobre a foto ou use o controle ({split}%)</label>
        <input id="comparacao-labial" type="range" min="0" max="100" value={split} aria-valuetext={`${split}% da imagem de antes`} onChange={(event) => setSplit(event.currentTarget.valueAsNumber)} className="block h-10 w-full cursor-ew-resize accent-accent sm:h-11" />
        <figcaption className="flex flex-wrap items-center justify-between gap-x-4 text-xs text-copy sm:text-sm">
          <span>Harmonização labial · Registro da clínica.</span>
          <button type="button" onClick={() => { flushSync(() => setSlide(0)); dialog.current?.showModal() }} className="inline-flex min-h-9 cursor-pointer items-center gap-2 text-xs font-semibold text-accent hover:underline sm:min-h-11 sm:text-sm">
            <Icon name="expand" className="size-4 sm:size-5" /> Ampliar fotos
          </button>
        </figcaption>
      </figure>

      <dialog
        ref={dialog}
        aria-labelledby="titulo-galeria"
        className="soft-dialog m-auto max-h-[calc(100dvh-1rem)] w-[min(31rem,calc(100%-1rem))] overflow-auto rounded-xl border border-line bg-paper p-5 text-ink shadow-2xl sm:p-7"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            changeSlide(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        <button type="button" aria-label="Fechar galeria" onClick={() => dialog.current?.close()} className="btn-trace absolute right-2 top-2 grid size-9 cursor-pointer place-items-center rounded-lg border border-transparent hover:bg-linen sm:size-11"><Icon name="close" className="size-4 sm:size-5" /></button>
        <h2 id="titulo-galeria" className="pr-11 font-display text-2xl sm:text-3xl">Harmonização labial</h2>
        <div className="relative mt-4 h-[min(53dvh,410px)] overflow-hidden rounded-lg bg-linen">
          {gallery.map(({ image, label }, index) => (
            <div key={image} aria-hidden={slide !== index} className={`absolute inset-0 transition-opacity duration-350 ${slide === index ? 'opacity-100' : 'opacity-0'}`}>
              <Photo name={image} alt={`${label} da harmonização labial`} className="mx-auto h-full w-full max-w-[300px] [&_img]:object-contain" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button type="button" aria-label="Foto anterior" onClick={() => changeSlide(-1)} className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line hover:bg-linen sm:size-11"><Icon name="arrow" className="size-4 rotate-180 sm:size-5" /></button>
          <p aria-live="polite" aria-atomic="true" className="text-xs font-semibold sm:text-sm">{gallery[slide].label} · {slide + 1} de {gallery.length}</p>
          <button type="button" aria-label="Próxima foto" onClick={() => changeSlide(1)} className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line hover:bg-linen sm:size-11"><Icon name="arrow" className="size-4 sm:size-5" /></button>
        </div>
      </dialog>
    </>
  )
}
