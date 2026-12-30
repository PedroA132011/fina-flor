import { useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Icon, outline, primary } from '@/components/ui'
import { wa } from '@/data/clinic'

const cleanText = (value: FormDataEntryValue | null) =>
  String(value ?? '')
    .normalize('NFC')
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '')
    .trim()

type ContactField = 'nome' | 'mensagem'

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({})
  const [messageLength, setMessageLength] = useState(0)
  const [link, setLink] = useState('')

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = cleanText(data.get('nome')).replace(/\s+/g, ' ')
    const message = cleanText(data.get('mensagem'))
    const next: typeof errors = {}
    if (name.length < 2 || name.length > 70 || !/\p{L}/u.test(name)) next.nome = 'Informe um nome válido, de 2 a 70 caracteres.'
    if (message.length < 10 || message.length > 500) next.mensagem = 'Escreva uma mensagem de 10 a 500 caracteres.'
    flushSync(() => {
      setErrors(next)
      setLink(Object.keys(next).length ? '' : wa(`Olá, Fina Flor! Meu nome é ${name}.\n\n${message}`))
    })
    if (next.nome || next.mensagem) {
      (form.elements.namedItem(next.nome ? 'nome' : 'mensagem') as HTMLElement | null)?.focus()
    } else {
      form.querySelector<HTMLAnchorElement>('#enviar-whatsapp')?.focus()
    }
  }

  const fieldStyle = 'mt-1.5 block min-h-11 w-full scroll-mt-24 rounded-lg border border-line bg-white px-3 py-2 text-base text-ink aria-invalid:border-[#a0352a] sm:min-h-12'

  return (
    <form
      noValidate
      onSubmit={prepare}
      onChange={(event) => {
        const target: EventTarget = event.target
        if (target instanceof HTMLTextAreaElement && target.name === 'mensagem') {
          setMessageLength(target.value.length)
        }
        const name = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement ? target.name : ''
        if ((name === 'nome' || name === 'mensagem') && errors[name]) {
          setErrors((current) => ({ ...current, [name]: undefined }))
        }
        if (link) setLink('')
      }}
      className="min-w-0 rounded-lg border border-line bg-paper p-4 text-ink sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <h3 className="font-display text-[clamp(1.65rem,4vw,1.875rem)] leading-tight">Envie uma mensagem</h3>
      <p id="contato-privacidade" className="mt-2 text-sm leading-relaxed text-copy">O site não guarda estes dados. Você poderá revisar a mensagem no WhatsApp antes de enviá-la. Não inclua informações de saúde ou documentos.</p>
      <label htmlFor="contato-nome" className="mt-5 block text-sm font-semibold">Seu nome</label>
      <input id="contato-nome" name="nome" autoComplete="given-name" required minLength={2} maxLength={70} aria-invalid={!!errors.nome} aria-describedby={errors.nome ? 'erro-nome' : undefined} className={fieldStyle} />
      {errors.nome && <p id="erro-nome" className="mt-1 text-sm text-[#902a23]">{errors.nome}</p>}

      <div className="mt-4 flex items-baseline justify-between gap-2">
        <label htmlFor="contato-mensagem" className="block text-sm font-semibold">Como podemos ajudar?</label>
        <span className="text-xs text-copy">{messageLength}/500</span>
      </div>
      <textarea id="contato-mensagem" name="mensagem" required minLength={10} maxLength={500} rows={3} aria-invalid={!!errors.mensagem} aria-describedby={errors.mensagem ? 'erro-mensagem' : 'contato-privacidade'} className={`${fieldStyle} resize-y`} />
      <div aria-live="polite" className="text-sm">
        {errors.mensagem && <p id="erro-mensagem" className="mt-1 text-[#902a23]">{errors.mensagem}</p>}
        {link && <p className="mt-3 font-semibold text-copy">Mensagem pronta. Abra o WhatsApp para revisar e enviar.</p>}
      </div>

      {!link ? (
        <button type="submit" className={`${primary} mt-5 w-fit`}>
          <Icon name="whatsapp" /> Preparar mensagem
        </button>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a id="enviar-whatsapp" href={link} target="_blank" rel="noopener noreferrer" className={`${primary} w-fit`}>
            <Icon name="whatsapp" /> Abrir WhatsApp
          </a>
          <button type="button" onClick={() => setLink('')} className={`${outline} w-fit`}>
            Editar mensagem
          </button>
        </div>
      )}
    </form>
  )
}
