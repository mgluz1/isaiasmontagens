import { Building2, MessageCircle, Warehouse } from 'lucide-react'
import { INDUSTRIAL_STEPS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteData'
import { PORTA_PALETE } from './Photo'

export function IndustrialSection() {
  const whatsappIndustrial = buildWhatsAppUrl(WHATSAPP_MESSAGES.industrial)

  return (
    <section
      id="porta-paletes"
      className="bg-industrial-grid relative overflow-hidden bg-[#12110F] py-20 text-[#F6F2EA] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Split: Strategy + Commercial Volume Photo */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-balance text-3xl font-bold leading-[1.03] tracking-[-0.03em] text-[#F6F2EA] sm:text-5xl">
              Montagem e desmontagem de{' '}
              <span className="font-editorial italic font-bold text-[#FFC800]">porta-paletes</span>{' '}
              em todo o Brasil.
            </h2>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#F6F2EA]/78 sm:text-lg">
              Soluções de montagem, desmontagem e remanejamento de estruturas de armazenagem para{' '}
              <strong className="font-semibold text-[#F6F2EA]">
                supermercados, atacadistas, distribuidoras, galpões e centros de distribuição
              </strong>
              . Atendimento nacional condicionado à análise técnica, logística e orçamento aprovado.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={whatsappIndustrial}
                target="_blank"
                rel="noreferrer"
                className="btn-solid btn-solid--on-dark bg-[#FFC800] px-6 py-4 text-[16px] text-[#161513]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.3} />
                <span>Falar sobre porta-paletes no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border border-[#F6F2EA]/18 bg-[#1B1A17] p-2.5">
              <div className="aspect-[4/5] max-h-[460px] w-full overflow-hidden rounded-[14px]">
                <img
                  {...PORTA_PALETE}
                  sizes="(min-width: 1024px) 40vw, calc(100vw - 60px)"
                  alt="Estruturas industriais de porta-paletes em galpão logístico"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-xs text-[#F6F2EA]/75">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#F6F2EA]">
                  <Warehouse className="h-4 w-4 text-[#FFC800]" />
                  Estruturas de porta-paletes e armazenagem
                </span>
                <span className="font-mono-tech text-[11px] text-[#FFC800]">B2B · NACIONAL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Process & Scope */}
        <div className="mt-16 border-t border-[#F6F2EA]/12 pt-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#F6F2EA] sm:text-3xl">
                Como avaliamos cada projeto industrial
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F6F2EA]/72 sm:text-[15px]">
                Cada galpão tem altura, volume e prazo próprios. O atendimento fora de Goiás é
                combinado com antecedência para alinhar deslocamento e cronograma com a sua equipe.
              </p>
            </div>
            <p className="flex items-center gap-2 text-xs font-medium text-[#F6F2EA]/70">
              <Building2 className="h-4 w-4 shrink-0 text-[#FFC800]" />
              Envie cidade/UF, tipo de operação e fotos direto pelo WhatsApp.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIAL_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-[#F6F2EA]/12 bg-[#1B1A17] p-6"
              >
                <span className="font-mono-tech inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FFC800]/60 bg-[#12110F] text-xs font-bold text-[#FFC800]">
                  {item.step}
                </span>
                <h4 className="mt-4 text-base font-bold text-[#F6F2EA]">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F2EA]/70">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
