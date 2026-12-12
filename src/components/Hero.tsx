import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight, Building2, Home, MapPin, MessageCircle } from 'lucide-react'
import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteData'
import { Photo, RETRATO_ISAEL } from './Photo'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

        tl.from('.hero-line', {
          yPercent: 112,
          duration: 0.95,
          stagger: 0.08,
        })
          .from(
            '.hero-copy',
            {
              y: 22,
              opacity: 0,
              duration: 0.8,
              stagger: 0.08,
            },
            '-=0.58',
          )
          .from(
            '.hero-portrait',
            {
              y: 36,
              opacity: 0,
              duration: 1.0,
            },
            '-=0.75',
          )
          .from(
            '.hero-float-photo',
            {
              y: 24,
              opacity: 0,
              scale: 0.96,
              duration: 0.85,
              stagger: 0.12,
              clearProps: 'transform,opacity',
            },
            '-=0.7',
          )
      })

      // Parallax só no desktop: no celular ele roda a cada rolagem (trabalho na thread principal)
      // para um deslocamento de poucos pixels que o usuário mal percebe.
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        gsap.to('.hero-parallax-back', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        gsap.to('.hero-parallax-front', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })
    },
    { scope: heroRef },
  )

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F6F2EA] pb-10 pt-6 sm:pt-8 lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <h1 className="text-balance text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#161513]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">Do móvel na caixa</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">ao ambiente pronto</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line block">
                  no{' '}
                  <span className="font-editorial italic font-bold text-[#9A5B04]">
                    nível e esquadro
                  </span>
                  .
                </span>
              </span>
            </h1>

            <p className="hero-copy mt-5 max-w-[58ch] text-base leading-relaxed text-[#4E4942] sm:text-lg sm:leading-relaxed">
              Montagem e desmontagem de móveis, cozinhas planejadas, painéis ripados e instalações
              em <strong className="font-semibold text-[#161513]">Goiânia e região</strong>. Para
              empresas, montagem e desmontagem de{' '}
              <strong className="font-semibold text-[#161513]">
                porta-paletes em todo o Brasil
              </strong>
              .
            </p>

            {/* Primary CTA (.btn-solid pure CSS) + Editorial Text Link */}
            <div className="hero-copy mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noreferrer"
                className="btn-solid bg-[#FFC800] px-5 py-3.5 text-[15px] text-[#161513] sm:px-6 sm:py-4 sm:text-[17px]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.3} />
                <span>Orçamento pelo WhatsApp</span>
              </a>

              <a
                href="#porta-paletes"
                className="link-editorial text-[15px] text-[#161513] hover:text-[#9A5B04]"
              >
                <span>Conhecer serviços industriais</span>
                <ArrowDown className="link-arrow h-4 w-4" strokeWidth={2.3} />
              </a>
            </div>

            {/* Direct practical context strip — real facts only */}
            <div className="hero-copy mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#161513]/12 pt-5 text-xs font-medium text-[#4E4942] sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-[#161513]">
                <MapPin className="h-4 w-4 shrink-0 text-[#9A5B04]" />
                Goiânia, Aparecida, Trindade, Goianira e Senador Canedo
              </span>
              <span className="hidden text-[#161513]/25 sm:inline">|</span>
              <span>WhatsApp direto: {BRAND.phoneDisplay}</span>
            </div>
          </div>

          {/* Right Architectural Composition with Real Photos */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[460px] lg:max-w-none">
              {/* Background warm architectural frame */}
              <div className="bg-drafting-grid relative overflow-hidden rounded-[26px] border-2 border-[#161513]/15 bg-[#EAE2D3] px-5 pt-6 sm:px-7 sm:pt-8">
                {/* Corner alignment hairlines */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-[#9A5B04]/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-[#9A5B04]/50"
                />

                {/* Top-left floating brand logo beside Isael */}
                <div className="hero-parallax-back absolute left-4 top-6 z-0 hidden w-36 sm:block">
                  <div className="hero-float-photo flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-[#161513]/15 bg-[#FCFBF8] p-4 shadow-[0_14px_28px_rgba(22,21,19,0.12)]">
                    {/* lazy: este bloco é `hidden` no celular, e uma imagem lazy escondida não baixa */}
                    <img
                      src="/logo.png"
                      alt="Logotipo Isael Montagens"
                      width={192}
                      height={175}
                      className="h-24 w-24 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                {/* Main Cutout of Isael */}
                <div className="hero-portrait relative z-10 flex justify-center sm:justify-end sm:pr-2">
                  {/* Maior elemento da primeira tela: prioridade alta. A altura é limitada pelo CSS
                      (380/410 px), então a largura exibida é ~253/273 px; `sizes` reflete isso. */}
                  <img
                    {...RETRATO_ISAEL}
                    sizes="(min-width: 640px) 273px, 253px"
                    alt="Isael — Montador profissional de móveis e instalações"
                    className="max-h-[380px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(22,21,19,0.18)] sm:max-h-[410px]"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Overlapping Proof Card: Real Completed Work */}
              <div className="hero-parallax-front relative z-20 -mt-9 ml-3 mr-3 sm:-mt-11 sm:ml-4 sm:mr-0 sm:max-w-[310px]">
                <a
                  href="#precisao"
                  className="hero-float-photo group flex items-center gap-3.5 rounded-2xl border-2 border-[#161513] bg-[#FCFBF8] p-2.5 shadow-[0_16px_32px_rgba(22,21,19,0.14)] transition-colors hover:bg-[#FFFFFF]"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#161513]/15">
                    <Photo
                      src="/fotos-39/foto-29.jpg"
                      sizes="56px"
                      loading="eager"
                      alt="Painel ripado amadeirado com iluminação LED instalado por Isael Montagens"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 pr-1">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A5B04]">
                      <span className="h-2 w-2 rounded-full bg-[#FFC800] ring-1 ring-[#161513]/40" />
                      Entregas reais
                    </p>
                    <p className="mt-0.5 text-sm font-bold leading-snug text-[#161513]">
                      Veja o acabamento real
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Two Service Fronts — Editorial Asymmetric Split */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[22px] border-2 border-[#161513] lg:mt-12 lg:grid-cols-12">
          {/* Local Residential & Commercial */}
          <a
            href="#servicos"
            className="group flex flex-col justify-between gap-5 bg-[#FCFBF8] p-7 transition hover:bg-[#FFFFFF] sm:p-8 lg:col-span-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE2D3] text-[#161513]">
                  <Home className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[#161513] sm:text-2xl">
                    Residencial e Comercial
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A5B04]">
                    Goiânia e Região Metropolitana
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#161513]/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#161513]" />
            </div>
            <p className="max-w-[54ch] text-sm leading-relaxed text-[#4E4942] sm:text-[15px]">
              Montagem e desmontagem de móveis, cozinhas planejadas, painéis e suportes de TV,
              placas WPC, coifas, fechaduras digitais e assistência técnica em móveis.
            </p>
          </a>

          {/* National Industrial Front */}
          <a
            href="#porta-paletes"
            className="group flex flex-col justify-between gap-5 border-t-2 border-[#161513] bg-[#161513] p-7 text-[#F6F2EA] transition hover:bg-[#1E1D1A] sm:p-8 lg:col-span-5 lg:border-l-2 lg:border-t-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC800] text-[#161513]">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[#F6F2EA] sm:text-2xl">
                    Industrial · Porta-Paletes
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FFC800]">
                    Projetos em todo o Brasil
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FFC800] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="text-sm leading-relaxed text-[#F6F2EA]/75 sm:text-[15px]">
              Montagem e desmontagem de estruturas de armazenagem para supermercados, atacadistas e
              centros de distribuição, mediante orçamento e avaliação logística.
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}
