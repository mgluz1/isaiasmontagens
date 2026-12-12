import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Instagram, MessageCircle, ShieldCheck, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteData'

export function FooterAndPrivacy() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [showMobileBar, setShowMobileBar] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowMobileBar(window.scrollY > 460)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!privacyOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [privacyOpen])

  const whatsappGeneral = buildWhatsAppUrl(WHATSAPP_MESSAGES.general)
  const whatsappIndustrial = buildWhatsAppUrl(WHATSAPP_MESSAGES.industrial)

  return (
    <>
      {/* FINAL CTA + FOOTER */}
      <footer className="bg-[#12110F] text-[#F6F2EA]">
        {/* Bold Final CTA Band */}
        <div className="border-b border-[#F6F2EA]/12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-10 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F6F2EA] sm:text-5xl">
                Pronto para tirar o seu móvel da caixa com{' '}
                <span className="font-editorial italic font-bold text-[#FFC800]">
                  tranquilidade
                </span>
                ?
              </h2>
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#F6F2EA]/75">
                Envie uma foto ou descrição do serviço no WhatsApp e receba o orçamento sem
                compromisso.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noreferrer"
                className="btn-solid btn-solid--on-dark bg-[#FFC800] px-7 py-4 text-[17px] text-[#161513]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.3} />
                <span>Solicitar orçamento agora</span>
              </a>
            </div>
          </div>
        </div>

        {/* Structured Official Footer */}
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandMark variant="light" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F6F2EA]/70">
                Montagem e desmontagem de móveis, instalações e assistência técnica em Goiânia e
                região metropolitana. Projetos industriais de porta-paletes em todo o Brasil.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F2EA]/20 px-3.5 py-2 text-xs font-semibold text-[#F6F2EA] transition hover:border-[#FFC800] hover:text-[#FFC800]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  {BRAND.instagramHandle}
                </a>
                <a
                  href={BRAND.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#F6F2EA]/20 px-3.5 py-2 text-xs font-semibold text-[#F6F2EA] transition hover:border-[#FFC800] hover:text-[#FFC800]"
                >
                  TikTok
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#F6F2EA]/20 px-3.5 py-2 text-xs font-semibold text-[#F6F2EA] transition hover:border-[#FFC800] hover:text-[#FFC800]"
                >
                  Facebook
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC800]">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F6F2EA]/75">
                <li>
                  <a href="#servicos" className="transition hover:text-[#F6F2EA]">
                    Serviços residenciais
                  </a>
                </li>
                <li>
                  <a href="#porta-paletes" className="transition hover:text-[#F6F2EA]">
                    Porta-paletes industrial
                  </a>
                </li>
                <li>
                  <a href="#projetos" className="transition hover:text-[#F6F2EA]">
                    Galeria de projetos reais
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="transition hover:text-[#F6F2EA]">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-[#F6F2EA]">
                    Dúvidas frequentes
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC800]">
                Contato direto
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F6F2EA]/75">
                <li>
                  <a
                    href={whatsappGeneral}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#F6F2EA] transition hover:text-[#FFC800]"
                  >
                    WhatsApp: {BRAND.phoneDisplay}
                  </a>
                </li>
                <li>Local: {BRAND.localCities.join(', ')} e região</li>
                <li>
                  <a
                    href={whatsappIndustrial}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-[#FFC800]"
                  >
                    Industrial: Porta-paletes em todo o Brasil
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F6F2EA]/12 pt-6 text-xs text-[#F6F2EA]/55 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.</p>
            <div className="flex flex-wrap items-center gap-5 sm:justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="underline underline-offset-4 transition hover:text-[#F6F2EA]"
              >
                Política de Privacidade
              </button>
              <a
                href="https://mglabss.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Desenvolvido por mglabs"
                className="group inline-flex items-center gap-2 rounded-lg text-xs tracking-[0.02em] text-[#F6F2EA] no-underline"
              >
                <span className="opacity-65 transition-opacity duration-200 group-hover:opacity-100">
                  desenvolvido por
                </span>
                <img
                  src="/assinatura/logo-mglabs.png"
                  alt="mglabs"
                  width={563}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="block h-[30px] w-auto rounded-lg bg-white px-2 py-[5px] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Discrete Mobile Floating WhatsApp CTA (does not block nav or footer) */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 right-4 z-30 sm:hidden"
          >
            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noreferrer"
              aria-label="Solicitar orçamento pelo WhatsApp"
              className="btn-solid bg-[#FFC800] px-4 py-3 text-sm text-[#161513]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.4} />
              <span>Orçamento</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Policy Dialog */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110F]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-[22px] border-2 border-[#161513] bg-[#FCFBF8] p-6 text-[#161513] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#9A5B04]" />
                  <h2 id="privacy-title" className="text-xl font-bold tracking-tight">
                    Política de Privacidade
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Fechar política de privacidade"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#161513]/20 text-[#161513] hover:bg-[#EAE2D3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#4E4942]">
                <p>
                  A <strong className="text-[#161513]">Isael Montagens</strong> respeita a sua
                  privacidade. Este site institucional tem caráter informativo e direciona pedidos
                  de orçamento diretamente para o WhatsApp oficial ({BRAND.phoneDisplay}).
                </p>
                <p>
                  <strong className="text-[#161513]">Armazenamento de dados:</strong> este site não
                  coleta nem grava dados pessoais em banco de dados. Todo pedido de orçamento é
                  iniciado voluntariamente pelo usuário diretamente no WhatsApp.
                </p>
                <p>
                  <strong className="text-[#161513]">Comunicação e atendimento:</strong> as
                  informações enviadas voluntariamente por você pelo WhatsApp (nome, cidade, fotos
                  ou dados do projeto) são utilizadas apenas para elaboração de orçamento,
                  agendamento e execução do serviço contratado.
                </p>
                <p>
                  Para dúvidas sobre privacidade ou solicitação de exclusão de conversas e dados de
                  atendimento, entre em contato diretamente pelo WhatsApp {BRAND.phoneDisplay}.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
