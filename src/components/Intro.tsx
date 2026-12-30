import { useLayoutEffect, useRef } from 'react'
import { Rose } from '@/components/ui'

export function Intro() {
  const ref = useRef<HTMLDialogElement>(null)
  const eligible = useRef(false)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return
    const dialog = ref.current
    if (!dialog) return
    try {
      if (!eligible.current && sessionStorage.getItem('fina-flor-intro')) return
      sessionStorage.setItem('fina-flor-intro', '1')
      eligible.current = true
    } catch { return }
    dialog.showModal()
    const timer = window.setTimeout(() => { if (dialog.open) dialog.close() }, 2900)
    const closeForReducedMotion = (event: MediaQueryListEvent) => { if (event.matches) dialog.close() }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    preference.addEventListener('change', closeForReducedMotion)
    return () => {
      window.clearTimeout(timer)
      preference.removeEventListener('change', closeForReducedMotion)
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="intro-marca" className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-transparent">
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#fff9f1_0%,#ecd6c2_100%)] motion-safe:animate-intro-veil">
        <div className="relative grid h-80 w-full max-w-lg place-items-center [perspective:520px]">
          <svg aria-hidden="true" className="col-start-1 row-start-1 h-44 w-28 overflow-visible drop-shadow-[0_18px_18px_#82513545] motion-safe:animate-intro-nail" viewBox="0 0 100 165" fill="none">
            <defs>
              <linearGradient id="vidrado"><stop stopColor="#a76959" /><stop offset=".22" stopColor="#e4aca0" /><stop offset=".45" stopColor="#f4d0c1" /><stop offset=".76" stopColor="#d89e8d" /><stop offset="1" stopColor="#b47d6e" /></linearGradient>
              <linearGradient id="reflexo" x1="22" y1="8" x2="57" y2="129" gradientUnits="userSpaceOnUse"><stop stopColor="#fff8ec" /><stop offset="1" stopColor="#fff8ec" stopOpacity="0" /></linearGradient>
            </defs>
            <path d="M50 5C34 5 15 28 10 62c-4 26-4 63 6 80 8 15 23 19 34 19s26-4 34-19c10-17 10-54 6-80C85 28 66 5 50 5Z" fill="url(#vidrado)" stroke="#a76b5a" />
            <path d="M25 108C17 75 27 34 47 21" stroke="url(#reflexo)" strokeWidth="4" strokeLinecap="round" />
            <path d="M80 124c-4 17-15 26-31 26" stroke="#fff4e5" strokeOpacity=".45" strokeLinecap="round" />
          </svg>
          <div className="col-start-1 row-start-1 flex flex-col items-center px-6 text-center motion-safe:animate-intro-brand">
            <Rose className="mb-2 h-14 w-12 text-accent sm:h-16 sm:w-14" />
            <p id="intro-marca" className="font-display text-5xl leading-none tracking-tight sm:text-7xl">Fina Flor</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[.18em] text-accent sm:text-sm">Estética avançada</p>
            <p className="mt-4 font-display text-xl italic text-copy sm:mt-5 sm:text-2xl">Sua beleza, em sua melhor versão.</p>
          </div>
        </div>
        <button type="button" onClick={() => ref.current?.close()} className="btn-trace absolute bottom-6 right-6 min-h-9 cursor-pointer rounded-lg border border-accent/60 px-3 text-xs font-semibold text-ink sm:bottom-9 sm:right-9 sm:min-h-11 sm:px-4 sm:text-sm">Pular abertura</button>
      </div>
    </dialog>
  )
}
