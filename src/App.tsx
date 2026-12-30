import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ContactForm } from '@/components/ContactForm'
import { Intro } from '@/components/Intro'
import { NailCarousel } from '@/components/NailCarousel'
import { ResultsGallery } from '@/components/ResultsGallery'
import { Brand, External, Eyebrow, Heading, Icon, outline, Photo, primary, Rose, section, wrap } from '@/components/ui'
import { faq, instagram, maps, navigation, treatments, values, wa } from '@/data/clinic'

export default function App() {
  const [menu, setMenu] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState<string>('inicio')
  const modal = useRef<HTMLDialogElement>(null)
  const mobileMenu = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const treatment = selected === null ? null : treatments[selected]

  useEffect(() => {
    if (!main.current || !('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          revealObserver.unobserve(target)
          if (!preference.matches) {
            target.animate?.(
              [{ opacity: 0.35, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 540, easing: 'ease-out', delay: Number((target as HTMLElement).dataset.reveal || 0), fill: 'backwards' },
            )
          }
        }
      },
      { threshold: 0.12 },
    )
    main.current.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))

    const navIds = navigation.map(([, id]) => id)
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    )
    navIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) sectionObserver.observe(element)
    })

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = (event: MediaQueryListEvent) => { if (event.matches && mobileMenu.current?.open) mobileMenu.current.close() }
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-paper focus:p-4">Ir para o conteúdo</a>

      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className={`${wrap} flex h-16 items-center justify-between gap-2 sm:h-[72px] lg:h-[84px] lg:gap-3`}>
          <Brand />
          <nav aria-label="Navegação principal" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                aria-current={activeSection === id ? 'location' : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm transition-colors hover:text-accent ${activeSection === id ? 'font-semibold text-accent' : 'text-copy'}`}
                href={`#${id}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 gap-2">
            <External href={wa()} className="btn-trace btn-trace-light grid size-9 place-items-center rounded-lg border border-transparent bg-accent text-white transition-colors hover:bg-ink sm:size-10">
              <span className="sr-only">Falar pelo WhatsApp</span>
              <Icon name="whatsapp" />
            </External>
            <button
              type="button"
              className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line text-ink sm:size-10 lg:hidden"
              aria-label="Abrir menu"
              aria-haspopup="dialog"
              aria-expanded={menu}
              aria-controls="menu-movel"
              onClick={() => { mobileMenu.current?.showModal(); setMenu(true) }}
            >
              <Icon name="menu" className="size-4 sm:size-5" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={mobileMenu}
        id="menu-movel"
        aria-label="Menu da Fina Flor"
        onClose={() => setMenu(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) event.currentTarget.close()
        }}
        className="soft-dialog fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(88vw,25rem)] max-w-none overflow-y-auto border-l border-line bg-paper p-6 text-ink shadow-xl motion-safe:open:animate-drawer"
      >
        <div className="flex items-center justify-between gap-3">
          <Brand />
          <button type="button" aria-label="Fechar menu" autoFocus onClick={() => mobileMenu.current?.close()} className="btn-trace grid size-9 cursor-pointer place-items-center rounded-lg border border-line hover:bg-linen sm:size-11">
            <Icon name="close" className="size-4 sm:size-5" />
          </button>
        </div>
        <nav aria-label="Navegação móvel" className="mt-6">
          {[...navigation, ['Perguntas frequentes', 'perguntas'] as const].map(([label, id]) => (
            <a
              key={id}
              aria-current={activeSection === id ? 'location' : undefined}
              className={`flex min-h-11 items-center border-b border-line px-1 text-sm hover:text-accent sm:min-h-12 sm:text-base ${activeSection === id ? 'font-semibold text-accent' : ''}`}
              href={`#${id}`}
              onClick={() => { mobileMenu.current?.close(); document.getElementById(id)?.focus({ preventScroll: true }) }}
            >
              {label}
            </a>
          ))}
          <External href={wa()} className={`${primary} mt-6 w-fit`}><Icon name="whatsapp" /> Agendar avaliação</External>
        </nav>
      </dialog>

      <main id="conteudo" ref={main}>
        <section id="inicio" tabIndex={-1} className="relative isolate scroll-mt-24 overflow-hidden bg-[#efe2d1]">
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#f4eade_0%,#f4eade_13%,#f4eadee8_29%,#f4eade70_47%,transparent_63%)] md:block" />
          <div className={`${wrap} relative flex items-center pb-8 pt-9 sm:py-12 md:min-h-[560px] md:py-16 xl:min-h-[610px]`}>
            <div className="w-full max-w-[560px] motion-safe:animate-reveal">
              <Eyebrow>Estética avançada em Florianópolis</Eyebrow>
              <h1 className="mt-4 font-display text-[clamp(2.55rem,8.5vw,3.75rem)] leading-[.9] tracking-[-.055em] md:mt-6 md:text-[clamp(3.4rem,7.2vw,7.05rem)] md:leading-[.85]">
                Beleza em sua<br /><em className="font-normal text-accent">forma natural.</em>
              </h1>
              <p className="mt-4 max-w-[385px] text-sm leading-relaxed text-copy sm:text-base md:mt-7 md:leading-[1.75]">Estética facial e corporal com ciência e sensibilidade para realçar o que já é seu.</p>
              <div className="mt-5 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
                <External href={wa()} className={primary}><Icon name="whatsapp" /> Agendar avaliação</External>
                <a href="#tratamentos" className={outline}>Ver tratamentos <Icon name="arrow" className="size-4 sm:size-5" /></a>
              </div>
            </div>
            <a href="#tratamentos" aria-label="Rolar para tratamentos" className="btn-trace absolute bottom-6 left-14 hidden size-11 place-items-center rounded-full border border-accent/55 text-accent transition-colors hover:bg-paper lg:grid">
              <Icon name="down" />
            </a>
          </div>
          <div className="h-[clamp(210px,61vw,395px)] md:absolute md:inset-0 md:-z-20 md:h-full">
            <Photo name="hero" alt="Retrato editorial em perfil, iluminado pela luz natural" eager sizes="100vw" className="size-full [&_img]:object-[right_41%] md:[&_img]:object-[center_39%] motion-safe:md:[&_img]:animate-[hero-zoom_linear_both] motion-safe:md:[&_img]:[animation-timeline:scroll(root_block)] motion-safe:md:[&_img]:[animation-range:0px_620px]" />
          </div>
        </section>

        <section aria-label="Diferenciais da Fina Flor" className="border-y border-line bg-linen">
          <div className={`${wrap} grid grid-cols-2 gap-y-4 py-5 sm:gap-y-5 sm:py-7 lg:grid-cols-4 lg:gap-0`}>
            {values.map(({ icon, title }, index) => (
              <div data-reveal={index * 55} className="flex items-center gap-2 px-2.5 odd:max-lg:pl-0 even:border-l even:border-line sm:justify-center sm:gap-3 lg:border-l lg:first:border-l-0" key={title}>
                <Icon name={icon} className="size-5 shrink-0 text-accent sm:size-6" />
                <span className="text-xs font-semibold text-copy sm:text-sm">{title}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="tratamentos" tabIndex={-1} className={`${section} ${wrap}`}>
          <div data-reveal="" className="text-center">
            <Eyebrow>Nossos tratamentos</Eyebrow>
            <Heading>Cuidado em cada <em className="font-normal text-accent">detalhe.</em></Heading>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-copy sm:text-base">Tratamentos faciais e corporais indicados a partir de uma avaliação individual.</p>
          </div>
          <div className="mt-7 grid gap-4 min-[480px]:grid-cols-2 sm:mt-9 sm:gap-5 lg:grid-cols-4">
            {treatments.map(({ name, image, position, intro }, index) => (
              <article data-reveal={index * 60} key={name} className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-paper transition-[translate,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <Photo key={image} name={image} alt="" position={position} className="aspect-[1.12] w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" />
                  <span aria-hidden="true" className="absolute left-3 top-3 grid size-8 place-items-center rounded bg-paper/95 text-xs font-semibold text-accent sm:size-9">0{index + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[1.6rem] leading-none tracking-tight sm:text-[1.85rem]">{name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-copy">{intro}</p>
                  <button
                    type="button"
                    onClick={() => { flushSync(() => setSelected(index)); modal.current?.showModal() }}
                    aria-label={`Saiba mais: ${name}`}
                    className="mt-2 inline-flex min-h-9 w-fit cursor-pointer items-center gap-2 text-xs font-semibold text-accent hover:underline sm:min-h-11 sm:text-sm"
                  >
                    <span aria-hidden="true" className="absolute inset-0" />
                    Saiba mais <Icon name="arrow" className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre" tabIndex={-1} className={`${section} bg-linen`}>
          <div className={wrap}>
            <div data-reveal="" className="mx-auto max-w-[760px]">
              <Eyebrow>Quem cuida de você</Eyebrow>
              <Heading>Dra. <em className="font-normal text-accent">Luana Lopes</em></Heading>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-accent sm:mt-4">Biomédica esteta · Responsável técnica · CRBM-5 013242</p>
              <div className="mt-5 text-sm leading-relaxed text-copy sm:text-base">
                <p>A formação em Biomedicina é a base do trabalho da Dra. Luana Lopes na Fina Flor.</p>
                <figure className="relative float-right mb-3 ml-4 mr-2 mt-2 w-[124px] rounded-lg border border-accent/35 bg-paper p-1.5 before:pointer-events-none before:absolute before:inset-0 before:translate-x-2 before:translate-y-2 before:rounded-lg before:border before:border-accent/35 min-[420px]:w-[152px] sm:mb-4 sm:ml-7 sm:mt-3 sm:w-[190px] sm:p-2 md:ml-9 md:w-[215px]">
                  <Photo name="luana" alt="Dra. Luana Lopes, de blazer preto, em um retrato com fundo verde-escuro" className="aspect-[401/552] w-full rounded" />
                </figure>
                <p className="mt-4">Em Florianópolis, ela atua com estética facial e corporal, unindo conhecimento técnico a um olhar atento para o que torna cada pessoa única.</p>
                <p className="mt-4">Na primeira consulta, a Dra. Luana escuta o que você busca, esclarece dúvidas e conversa com você sobre quais cuidados fazem sentido para o seu caso.</p>
              </div>
              <div className="clear-both pt-6">
                <External href={wa()} className={`${outline} w-fit`}>Agendar uma avaliação <Icon name="arrow" className="size-4 sm:size-5" /></External>
              </div>
            </div>
          </div>
        </section>

        <section id="resultados" tabIndex={-1} className={`${section} ${wrap} grid items-center gap-9 md:grid-cols-[.85fr_1fr] lg:gap-20`}>
          <div data-reveal="">
            <Eyebrow>Antes e depois</Eyebrow>
            <Heading>Resultados com <em className="font-normal text-accent">naturalidade.</em></Heading>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-copy sm:text-base">Veja um registro de harmonização labial compartilhado pela Fina Flor. Os resultados variam de pessoa para pessoa e não representam garantia de efeito.</p>
            <External href={instagram} className={`${outline} mt-7 w-fit`}><Icon name="instagram" /> Ver mais no Instagram</External>
          </div>
          <div data-reveal="80"><ResultsGallery /></div>
        </section>

        <section id="galeria" tabIndex={-1} className={`${section} border-t border-line`}>
          <div data-reveal="" className={`${wrap} text-center`}>
            <Eyebrow>Galeria</Eyebrow>
            <Heading>Beleza nos <em className="font-normal text-accent">detalhes.</em></Heading>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-copy sm:text-base">Clique em qualquer imagem para ampliar.</p>
          </div>
          <NailCarousel />
        </section>

        <section id="diferenciais" className={`${section} border-y border-line bg-linen`}>
          <div className={wrap}>
            <div data-reveal="" className="text-center"><Eyebrow>Nosso compromisso</Eyebrow><Heading>Estética com <em className="font-normal text-accent">propósito.</em></Heading></div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon, title, detail }, index) => (
                <article data-reveal={index * 55} key={title} className="border-t border-accent/45 pt-5">
                  <Icon name={icon} className="size-7 text-accent" />
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-copy">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="depoimentos" tabIndex={-1} data-reveal="" className={`${section} ${wrap} text-center`}>
          <Rose className="mx-auto mb-4 h-12 w-11 text-accent sm:h-13 sm:w-12" />
          <Eyebrow>Depoimentos</Eyebrow>
          <Heading>Experiências de <em className="font-normal text-accent">quem nos visita.</em></Heading>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-copy sm:text-base">Conheça a clínica nas redes sociais ou conte como foi o seu atendimento. Sua experiência ajuda outras pessoas a escolherem com confiança.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            <External href={maps} className={outline}><Icon name="pin" className="size-4 sm:size-5" /> Consultar no Google Maps</External>
            <External href={instagram} className={outline}><Icon name="instagram" /> Visitar o Instagram</External>
          </div>
        </section>

        <section id="perguntas" tabIndex={-1} className={`${section} border-t border-line bg-linen`}>
          <div data-reveal="" className={`${wrap} grid gap-7 md:grid-cols-[.75fr_1fr] lg:gap-20`}>
            <div><Eyebrow>Antes da sua visita</Eyebrow><Heading>Perguntas <em className="font-normal text-accent">frequentes.</em></Heading></div>
            <div>
              {faq.map(([question, answer]) => (
                <details key={question} className="group border-b border-line first:border-t">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold sm:min-h-14 sm:text-base [&::-webkit-details-marker]:hidden">
                    {question}
                    <Icon name="plus" className="size-4 shrink-0 text-accent transition-transform group-open:rotate-45 sm:size-5" />
                  </summary>
                  <p className="pb-4 pr-6 text-sm leading-relaxed text-copy motion-safe:animate-reveal">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" tabIndex={-1} aria-labelledby="contato-titulo" className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-10 text-paper sm:py-14 lg:py-16">
          <Rose className="pointer-events-none absolute -right-12 -top-8 -z-10 h-52 w-48 -rotate-15 text-[#bd9576]/15 sm:-right-14 sm:-top-10 sm:h-72 sm:w-64 lg:-right-20 lg:-top-16 lg:h-[510px] lg:w-[470px]" />
          <div data-reveal="" className={`${wrap} grid items-start gap-6 max-lg:max-w-2xl lg:grid-cols-[.9fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 xl:gap-x-20`}>
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-[.16em] text-[#f0c8aa]">Fina Flor · Florianópolis, SC</p>
              <h2 id="contato-titulo" className="mt-3 font-display text-[clamp(2.1rem,4vw,3.25rem)] leading-tight tracking-[-.035em]">Vamos conversar?</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed sm:text-base">Tire dúvidas e agende sua avaliação pelo WhatsApp.</p>
              <External href={wa()} className={`${primary} mt-5 w-fit hover:bg-[#69432f]`}><Icon name="whatsapp" /> Agendar pelo WhatsApp</External>
            </div>
            <ContactForm />
            <address className="min-w-0 space-y-1 border-t border-paper/30 pt-4 not-italic lg:col-start-1 lg:row-start-2">
              <External href={maps} className="flex min-h-11 items-start gap-3 py-2 text-sm leading-relaxed hover:underline">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-[#f0c8aa]" />
                <span>Rua Felipe Schmidt, 390 · 1º andar, sala 109<br />Centro, Florianópolis – SC · CEP 88010-001<br /><span className="font-semibold">Abrir no Google Maps</span></span>
              </External>
              <External href={instagram} className="flex min-h-11 items-center gap-3 text-sm hover:underline">
                <Icon name="instagram" className="shrink-0 text-[#f0c8aa]" /> @studioluanalopes
              </External>
              <External href={wa()} className="flex min-h-11 items-center gap-3 text-sm hover:underline">
                <Icon name="whatsapp" className="shrink-0 text-[#f0c8aa]" /> (48) 9975-7877
              </External>
            </address>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-6 lg:pr-24`}>
          <Brand />
          <a href="#perguntas" className="inline-flex min-h-10 items-center text-sm font-semibold text-accent hover:underline sm:min-h-11">Perguntas frequentes</a>
          <p className="text-xs leading-relaxed text-copy sm:text-sm">© {new Date().getFullYear()} Fina Flor Estética Avançada · CRBM-5 013242</p>
        </div>
      </footer>

      <External href={wa()} className="btn-trace btn-trace-light fixed right-7 bottom-7 z-20 hidden size-13 place-items-center rounded-full border border-white/60 bg-accent text-white shadow-lg transition-colors hover:bg-ink lg:grid">
        <span className="sr-only">Agendar pelo WhatsApp</span>
        <Icon name="whatsapp" className="size-5" />
      </External>

      <dialog
        ref={modal}
        aria-labelledby="tratamento-titulo"
        className="soft-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100%-2rem))] overflow-auto rounded-xl border border-line bg-paper p-5 text-ink shadow-2xl sm:p-8"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect()
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close()
          }
        }}
      >
        <button aria-label="Fechar detalhes" onClick={() => modal.current?.close()} className="btn-trace absolute right-3 top-3 grid size-9 cursor-pointer place-items-center rounded-lg border border-transparent text-accent hover:bg-linen sm:size-11">
          <Icon name="close" className="size-4 sm:size-5" />
        </button>
        {treatment && (
          <>
            <p className="pr-10 text-xs font-semibold uppercase tracking-[.15em] text-accent sm:text-sm">Tratamentos</p>
            <h2 id="tratamento-titulo" className="mt-4 font-display text-[clamp(2.25rem,8vw,3rem)] leading-none">{treatment.name}</h2>
            <p className="mt-5 text-sm leading-relaxed text-copy sm:text-base">{treatment.detail}</p>
            <External href={wa(`Olá, Fina Flor! Gostaria de agendar uma avaliação para ${treatment.name.toLowerCase()}.`)} className={`${primary} mt-7 w-fit`}>
              <Icon name="whatsapp" /> Agendar avaliação
            </External>
          </>
        )}
      </dialog>

      <Intro />
    </>
  )
}
