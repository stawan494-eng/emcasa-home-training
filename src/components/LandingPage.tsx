import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Play,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  BENEFITS,
  BRAND_ASSETS,
  DELIVERABLES,
  FAQS,
  TRANSFORMATIONS,
} from '@/data/landingContent';
import { ResilientImage } from '@/components/ResilientImage';
import { EnrollmentModal } from '@/components/EnrollmentModal';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { PurchaseToast } from '@/components/PurchaseToast';
import { OfferCard } from '@/components/OfferCard';

export function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');
  const [viewerCount, setViewerCount] = useState<number>(41);

  useEffect(() => {
    setViewerCount(Math.floor(Math.random() * 16) + 34);
    const interval = window.setInterval(() => {
      setViewerCount((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + (delta === 0 ? 1 : delta);
        return Math.min(56, Math.max(27, next));
      });
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  const formatBrazilDate = (date: Date) =>
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date);

  const [todayFormatted, setTodayFormatted] = useState<string>(() =>
    formatBrazilDate(new Date()),
  );

  useEffect(() => {
    let timeOffsetMs = 0;
    let isMounted = true;

    const refreshDate = () => {
      if (!isMounted) return;
      setTodayFormatted(formatBrazilDate(new Date(Date.now() + timeOffsetMs)));
    };

    const syncServerClock = async () => {
      try {
        const res = await fetch(window.location.href, {
          method: 'HEAD',
          cache: 'no-store',
        });
        const serverDateHeader = res.headers.get('date');
        if (serverDateHeader) {
          const serverTime = Date.parse(serverDateHeader);
          if (!Number.isNaN(serverTime)) {
            timeOffsetMs = serverTime - Date.now();
          }
        }
      } catch {
        // Fallback smoothly to local clock in America/Sao_Paulo
      }
      refreshDate();
    };

    syncServerClock();

    const minuteTicker = window.setInterval(refreshDate, 60000);
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void syncServerClock();
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      isMounted = false;
      window.clearInterval(minuteTicker);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  const openEnrollment = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen bg-white text-slate-900">

      <main>
        {/* Hero Section */}
        <section
          id="inicio"
          className="relative bg-gradient-to-b from-purple-800 via-purple-700 to-fuchsia-600 px-4 pt-10 pb-14 text-white sm:px-6 lg:pt-14 lg:pb-16"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-display tracking-tight text-balance">
              <span className="block text-2xl font-bold leading-snug text-white sm:text-3xl md:text-[34px]">
                Seque a pochete e defina cintura em até{' '}
                <span className="text-[#ffe193]">30 dias</span>
              </span>
              <span className="mt-1 block text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl md:text-[52px]">
                treinando em casa
              </span>
            </h1>

            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-white bg-white p-1.5 shadow-[0_28px_65px_-12px_rgba(15,0,38,0.85)] ring-4 ring-purple-950/20 sm:p-2">
              <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100">
                <ResilientImage
                  src="/assets/aistudio/Corpo_Slim__Transforme_Seu_Corpo_86097959.png"
                  alt="Mockup completo do método Corpo Slim em computador, tablet, celular, caderno de exercícios e guia alimentar"
                  className="aspect-video w-full object-cover contrast-[1.06] saturate-[1.06]"
                  fallbackTitle="Corpo Slim - Programa Completo"
                  fallbackSubtitle="Acesso pelo celular, tablet, computador e guias práticos"
                  aspectClass="aspect-video w-full"
                  loading="eager"
                />
              </div>
            </div>

            <p className="mx-auto mt-7 max-w-2xl text-base font-normal leading-relaxed text-purple-50 sm:text-xl">
              Exercícios simples, apenas <strong className="font-bold text-white">20 minutos</strong> por dia e tenha{' '}
              <strong className="font-bold text-[#ffe193]">resultados garantidos!</strong>
            </p>

            <div className="mt-5 flex justify-center">
              <a
                href="#programa"
                aria-label="Descer para ver o que você vai receber"
                className="group inline-flex flex-col items-center rounded-full px-5 py-2 text-[#ffe193] transition-transform duration-200 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <ChevronDown
                  className="h-6 w-6 stroke-[2.75] text-white/75 transition-colors group-hover:text-white animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-3.5 h-7 w-7 stroke-[2.75] text-[#ffe193] drop-shadow-[0_2px_8px_rgba(15,0,38,0.45)] animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-4 h-6 w-6 stroke-[2.75] text-white/90 animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* What You Receive Section */}
        <section
          id="programa"
          className="border-t border-white/15 bg-gradient-to-r from-fuchsia-600 via-purple-700 to-purple-900 px-4 py-16 text-white sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-amber-200 text-balance sm:text-4xl">
                Você vai <span className="italic">RECEBER</span>
              </h2>
              <p className="mt-2 text-base text-purple-50 sm:text-lg">
                Tudo que precisa para{' '}
                <strong className="font-bold text-amber-200">
                  transformar o seu corpo rápido
                </strong>{' '}
                e sem sair de casa.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-4xl space-y-5 sm:space-y-6">
              {DELIVERABLES.map((item, index) => {
                const isImageRight = index % 2 === 1;

                return (
                  <article
                    key={item.id}
                    className="grid min-h-[245px] grid-cols-2 overflow-hidden rounded-2xl bg-white text-slate-900 shadow-lg sm:min-h-[300px]"
                  >
                    <div
                      className={`flex items-center justify-center bg-purple-50/70 p-3 sm:p-6 ${
                        isImageRight ? 'order-2' : 'order-1'
                      }`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="h-40 w-full rounded-xl object-contain sm:h-56"
                        fallbackTitle={`${item.number}. ${item.title}`}
                        aspectClass="h-40 w-full sm:h-56"
                      />
                    </div>
                    <div
                      className={`flex flex-col justify-center p-3.5 sm:p-8 ${
                        isImageRight ? 'order-1' : 'order-2'
                      }`}
                    >
                      <span className="text-[11px] font-bold tracking-wide text-fuchsia-600 tabular-nums sm:text-xs">
                        Módulo {item.number}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold leading-snug text-purple-900 sm:mt-1 sm:text-2xl sm:leading-tight">
                        {item.title}
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-snug text-purple-950/90 sm:mt-4 sm:space-y-2.5 sm:text-sm sm:leading-relaxed">
                        {item.highlights.map((hl, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 sm:gap-2">
                            <Play
                              className="mt-0.5 h-3 w-3 shrink-0 fill-emerald-500 text-emerald-500 sm:mt-1 sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-semibold text-fuchsia-600">
                                {hl.lead}
                              </strong>{' '}
                              {hl.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="#resultados"
                aria-label="Descer para ver os resultados das alunas"
                className="group inline-flex flex-col items-center rounded-full px-5 py-2 text-[#ffe193] transition-transform duration-200 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <ChevronDown
                  className="h-6 w-6 stroke-[2.75] text-white/75 transition-colors group-hover:text-white animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-3.5 h-7 w-7 stroke-[2.75] text-[#ffe193] drop-shadow-[0_2px_8px_rgba(15,0,38,0.45)] animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-4 h-6 w-6 stroke-[2.75] text-white/90 animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Social Proof / Transformations Section */}
        <section id="resultados" className="overflow-x-clip bg-fuchsia-50/60 px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <div
                className="mb-2 flex items-center justify-center gap-1 text-amber-400"
                aria-label="Avaliação 5 de 5 estrelas"
              >
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="h-5 w-5 fill-amber-400" aria-hidden="true" />
                ))}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-purple-800 text-balance sm:text-4xl">
                Já são milhares de alunas satisfeitas e transformadas
              </h2>
              <p className="mt-3 text-base leading-relaxed text-purple-900/80 sm:text-lg">
                Experimente um{' '}
                <strong className="font-semibold text-purple-950">
                  método seguro, comprovado e que vai te deixar em forma de vez!
                </strong>
              </p>
            </div>

            <TestimonialsCarousel items={TRANSFORMATIONS} />

            <OfferCard
              viewerCount={viewerCount}
              todayFormatted={todayFormatted}
              onEnroll={openEnrollment}
            />

            <div className="mt-9 flex justify-center">
              <a
                href="#beneficios"
                aria-label="Descer para ver os benefícios do programa"
                className="group inline-flex flex-col items-center rounded-full px-5 py-2 text-purple-700 transition-transform duration-200 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
              >
                <ChevronDown
                  className="h-6 w-6 stroke-[2.75] text-purple-400 transition-colors group-hover:text-purple-600 animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-3.5 h-7 w-7 stroke-[2.75] text-fuchsia-600 drop-shadow-[0_2px_6px_rgba(109,0,184,0.2)] animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-4 h-6 w-6 stroke-[2.75] text-purple-800 animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="beneficios" className="bg-amber-100/80 px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-purple-800 text-balance sm:text-4xl">
                Benefícios do programa
              </h2>
              <p className="mt-2 text-base text-purple-950 sm:text-lg">
                Siga nossos treinos inteligentes do conforto de casa{' '}
                <strong className="font-bold text-fuchsia-600">
                  e veja o seu corpo mudar pra vida toda!
                </strong>
              </p>
            </div>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-4">
                {BENEFITS.slice(0, 2).map((benefit) => (
                  <div
                    key={benefit.id}
                    className="rounded-2xl border border-amber-200/80 bg-white p-6 text-center shadow-sm"
                  >
                    {benefit.photo ? (
                      <div
                        role="img"
                        aria-label={benefit.title}
                        className="mx-auto mb-3 h-20 w-20 rounded-full border-2 border-fuchsia-400 bg-no-repeat shadow-md ring-4 ring-fuchsia-100 sm:h-24 sm:w-24"
                        style={{
                          backgroundImage: `url(${benefit.photo.url})`,
                          backgroundSize: benefit.photo.size,
                          backgroundPosition: benefit.photo.position,
                        }}
                      />
                    ) : (
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center">
                        <ResilientImage
                          src={benefit.iconUrl}
                          alt={benefit.title}
                          className="h-12 w-12 object-contain"
                          fallbackTitle=""
                          aspectClass="h-12 w-12"
                        />
                      </div>
                    )}
                    <h3 className="font-display text-xl font-bold text-fuchsia-600">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:col-span-4">
                <ResilientImage
                  src={BRAND_ASSETS.benefitsFigure}
                  alt="Benefícios do programa Exercício em Casa"
                  className="max-h-96 w-auto object-contain"
                  fallbackTitle="Corpo em Forma"
                  fallbackSubtitle="Treinos focados em resultado feminino"
                  aspectClass="h-80 w-full"
                />
              </div>

              <div className="space-y-6 lg:col-span-4">
                {BENEFITS.slice(2, 4).map((benefit) => (
                  <div
                    key={benefit.id}
                    className="rounded-2xl border border-amber-200/80 bg-white p-6 text-center shadow-sm"
                  >
                    {benefit.photo ? (
                      <div
                        role="img"
                        aria-label={benefit.title}
                        className="mx-auto mb-3 h-20 w-20 rounded-full border-2 border-fuchsia-400 bg-no-repeat shadow-md ring-4 ring-fuchsia-100 sm:h-24 sm:w-24"
                        style={{
                          backgroundImage: `url(${benefit.photo.url})`,
                          backgroundSize: benefit.photo.size,
                          backgroundPosition: benefit.photo.position,
                        }}
                      />
                    ) : (
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center">
                        <ResilientImage
                          src={benefit.iconUrl}
                          alt={benefit.title}
                          className="h-12 w-12 object-contain"
                          fallbackTitle=""
                          aspectClass="h-12 w-12"
                        />
                      </div>
                    )}
                    <h3 className="font-display text-xl font-bold text-fuchsia-600">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <OfferCard
              viewerCount={viewerCount}
              todayFormatted={todayFormatted}
              onEnroll={openEnrollment}
            />

            <div className="mt-9 flex justify-center">
              <a
                href="#biotipo"
                aria-label="Descer para descobrir como funciona para o seu biotipo"
                className="group inline-flex flex-col items-center rounded-full px-5 py-2 text-purple-700 transition-transform duration-200 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
              >
                <ChevronDown
                  className="h-6 w-6 stroke-[2.75] text-purple-500 transition-colors group-hover:text-purple-700 animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-3.5 h-7 w-7 stroke-[2.75] text-fuchsia-600 drop-shadow-[0_2px_6px_rgba(109,0,184,0.2)] animate-bounce"
                  aria-hidden="true"
                />
                <ChevronDown
                  className="-mt-4 h-6 w-6 stroke-[2.75] text-purple-800 animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Biotype & Metabolism Section */}
        <section
          id="biotipo"
          className="bg-gradient-to-tr from-purple-900 via-purple-800 to-fuchsia-600 px-4 py-16 text-center text-white sm:px-6 lg:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex justify-center">
              <ResilientImage
                src={BRAND_ASSETS.biotypeHeader}
                alt="Método personalizado por biotipo"
                className="h-auto max-h-32 w-auto object-contain"
                fallbackTitle="Treinos certos para o seu biotipo"
                aspectClass="h-24 w-72"
              />
            </div>

            <p className="text-lg leading-relaxed text-white sm:text-xl">
              Você <strong className="font-bold">já tentou de tudo</strong> para entrar em forma e{' '}
              <strong className="font-bold">nada funciona?</strong>
            </p>
            <p className="mt-3 text-lg leading-relaxed text-purple-50 sm:text-xl">
              <strong className="font-bold text-white">Calma!</strong> Siga nosso método, com os treinos certos pro{' '}
              <strong className="font-bold text-white">seu biotipo</strong>, e veja a chave do seu{' '}
              <strong className="font-bold text-white">metabolismo</strong> virar.
            </p>

            <div className="mx-auto my-8 flex justify-center">
              <ResilientImage
                src={BRAND_ASSETS.biotypeDiagram}
                alt="Como ativar seu metabolismo de acordo com o biotipo"
                className="max-h-80 w-auto rounded-2xl object-contain"
                fallbackTitle="Ativação Metabólica Inteligente"
                fallbackSubtitle="Descubra seu biotipo dentro da plataforma"
                aspectClass="h-64 w-full max-w-md"
              />
            </div>

            <p className="text-lg text-white sm:text-xl">
              Seu corpo vai ficar em forma com{' '}
              <strong className="font-bold text-amber-200">muito menos esforço...</strong>
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold uppercase tracking-wide text-amber-200 sm:text-3xl">
              E bem mais rápido!
            </p>
            <p className="mt-1 text-base font-medium text-purple-100">
              Tá pronta pra começar?
            </p>
          </div>
        </section>

        {/* 30-Day Guarantee Section */}
        <section id="garantia" className="bg-white px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-4xl rounded-3xl border border-purple-200/70 bg-slate-50/70 p-8 text-center sm:p-12">
            <div className="mx-auto mb-5 flex justify-center">
              <ResilientImage
                src={BRAND_ASSETS.guaranteeBadge}
                alt="Selo de Garantia incondicional cintura fina em 30 dias"
                className="h-44 w-auto object-contain"
                fallbackTitle="Garantia de 30 Dias"
                fallbackSubtitle="Resultados comprovados ou seu dinheiro de volta"
                aspectClass="h-40 w-52"
              />
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-purple-800 text-balance sm:text-4xl">
              Garantia incondicional cintura fina em 30 dias
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-purple-900">
              Siga o método sem faltar{' '}
              <strong className="font-bold text-fuchsia-600">por 30 dias.</strong>{' '}
              Se você não vir o seu corpo mudando pra valer,{' '}
              <strong className="font-bold text-fuchsia-600">
                é só pedir seu $$ de volta.
              </strong>
            </p>

            <div className="mt-7 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={openEnrollment}
                className="w-full cursor-pointer rounded-full bg-[#119A20] px-10 py-3.5 text-lg font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#0D831A] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
              >
                Começar Agora
              </button>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>7 dias de garantia incondicional + 30 dias de garantia de resultados</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section id="duvidas" className="bg-fuchsia-50/70 px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-display text-3xl font-bold tracking-tight text-purple-800 sm:text-4xl">
              Dúvidas Frequentes
            </h2>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-purple-200/70 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-purple-50/50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-purple-700"
                    >
                      <span className="font-display text-lg font-bold text-purple-900 sm:text-xl">
                        <span className="mr-2 tabular-nums text-fuchsia-600">
                          {faq.number}.
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-purple-700 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-purple-100 px-5 py-4 text-sm leading-relaxed text-slate-700 space-y-2">
                        {faq.answer.map((paragraph, idx) => (
                          <p key={idx} className="flex items-start gap-2">
                            {faq.answer.length > 1 && (
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                                aria-hidden="true"
                              />
                            )}
                            <span>{paragraph}</span>
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="bg-fuchsia-600 px-4 py-14 text-center text-white sm:px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Não perca essa chance, <span className="text-amber-200">você merece!!</span>
            </h2>
            <p className="mt-3 text-lg text-fuchsia-50">
              Clique no botão abaixo e comece hoje mesmo a sua transformação.
            </p>
            <button
              type="button"
              onClick={openEnrollment}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#119A20] px-10 py-4 text-lg font-bold text-white shadow-lg transition-colors duration-150 hover:bg-[#0D831A] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Começar agora
            </button>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-fuchsia-700 px-4 py-8 text-center text-purple-100 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-center">
          <p className="text-xs text-purple-100/90">
            Dúvidas ou suporte: contato@exercicioemcasa.com.br · *Resultados variam conforme dedicação individual.
          </p>
        </div>
      </footer>

      <EnrollmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <PurchaseToast />
    </div>
  );
}
