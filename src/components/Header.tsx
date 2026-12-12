import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteData'

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Porta-Paletes', href: '#porta-paletes' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Dúvidas', href: '#faq' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const whatsappHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.general)

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#161513]/12 bg-[#F6F2EA]/96'
          : 'border-b border-transparent bg-[#F6F2EA]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        <a href="#inicio" aria-label="Isael Montagens — Início" className="rounded-lg">
          <BrandMark variant="dark" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#161513]/80 transition hover:text-[#161513] hover:underline hover:decoration-[#9A5B04] hover:decoration-2 hover:underline-offset-6"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-solid hidden bg-[#FFC800] px-4 py-2.5 text-[15px] text-[#161513] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.3} />
            <span>Solicitar orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 border-[#161513] bg-[#FCFBF8] text-[#161513] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Menu mobile"
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-y border-[#161513]/12 bg-[#FCFBF8] shadow-[0_18px_30px_rgba(22,21,19,0.10)] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-[#161513] transition hover:bg-[#EAE2D3]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 border-t border-[#161513]/10 pt-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-solid w-full bg-[#FFC800] px-5 py-3.5 text-base text-[#161513]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.3} />
                  <span>Orçamento pelo WhatsApp</span>
                </a>
                <p className="mt-3 text-center text-xs font-medium text-[#4E4942]">
                  {BRAND.phoneDisplay} · Goiânia e Região · Industrial Brasil
                </p>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
