import { ShoppingCart } from 'lucide-react';
import { CHECKOUT_URL, DELIVERABLES } from '../data/landingContent';
import { ResilientImage } from './ResilientImage';

interface OfferCardProps {
  viewerCount: number;
  todayFormatted: string;
}

export function OfferCard({
  viewerCount,
  todayFormatted,
}: OfferCardProps) {
  return (
    <div className="mx-auto mt-12 max-w-lg rounded-[26px] bg-gradient-to-br from-purple-700 via-fuchsia-600 to-purple-800 p-[3px] shadow-[0_20px_50px_-12px_rgba(109,0,184,0.35)] ring-4 ring-purple-500/15">
      <div className="rounded-[23px] bg-white px-5 py-7 text-center sm:px-8 sm:py-9">
        <p className="inline-flex items-center justify-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 shrink-0 rounded-full bg-rose-600 shadow-[0_0_0_3px_rgba(225,29,72,0.18)]"
          />
          <span className="tabular-nums">
            {viewerCount} pessoas estão vendo esta oferta agora
          </span>
        </p>

        <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-purple-900 text-balance sm:text-3xl">
          Não perca esta oportunidade! Treinos em casa para{' '}
          <span className="underline decoration-fuchsia-500 decoration-2 underline-offset-4">
            secar a pochete e definir cintura.
          </span>
        </h3>

        <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-slate-700 sm:text-base">
          Só hoje, você garante sua vaga com{' '}
          <strong className="font-bold text-slate-900">desconto especial</strong>,{' '}
          <strong className="font-bold text-slate-900">acesso imediato</strong> no celular ou TV e{' '}
          <strong className="font-bold text-slate-900">novos treinos todos os meses</strong>.
        </p>

        <div
          onContextMenu={(event) => event.preventDefault()}
          className="relative mx-auto mt-6 grid max-w-md grid-cols-12 items-end overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-fuchsia-50 px-3 pt-4"
        >
          <div className="relative z-10 col-span-7 flex flex-col items-center pb-3">
            <div className="w-full overflow-hidden rounded-xl border border-purple-200/80 bg-white p-1.5 shadow-md">
              <ResilientImage
                protectInteractions
                src={DELIVERABLES[0]?.image ?? ''}
                alt="Plataforma Exercício em Casa com mais de 250 treinos"
                className="h-32 w-full rounded-lg object-contain sm:h-36"
                fallbackTitle="Plataforma Exercício em Casa"
                aspectClass="h-32 w-full sm:h-36"
              />
            </div>
            <div className="-mt-5 mr-1 ml-auto grid w-[88%] grid-cols-2 gap-1.5">
              <div className="overflow-hidden rounded-lg border border-purple-200/90 bg-white p-1 shadow">
                <ResilientImage
                  protectInteractions
                  src={DELIVERABLES[1]?.image ?? ''}
                  alt="Treinos rápidos para emagrecer"
                  className="h-14 w-full object-contain sm:h-16"
                  fallbackTitle="Treinos Rápidos"
                  aspectClass="h-14 w-full sm:h-16"
                />
              </div>
              <div className="overflow-hidden rounded-lg border border-purple-200/90 bg-white p-1 shadow">
                <ResilientImage
                  protectInteractions
                  src={DELIVERABLES[3]?.image ?? ''}
                  alt="Exercícios para secar a barriga"
                  className="h-14 w-full object-contain sm:h-16"
                  fallbackTitle="Secar Barriga"
                  aspectClass="h-14 w-full sm:h-16"
                />
              </div>
            </div>
          </div>

          <div className="col-span-5 flex justify-end self-end">
            <ResilientImage
              protectInteractions
              src="/assets/aistudio/image_5d1e8375.png"
              alt="Mulher com abdômen definido representando resultados do programa"
              className="h-52 w-full rounded-t-xl object-cover object-top sm:h-60"
              fallbackTitle="Resultados Reais"
              aspectClass="h-52 w-full sm:h-60"
              loading="eager"
            />
          </div>
        </div>

        <p className="mt-6 font-display text-xl font-extrabold uppercase tracking-wide text-red-600 sm:text-2xl">
          DESCONTO POR TEMPO LIMITADO
        </p>

        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Preço normal:{' '}
          <span className="font-medium line-through decoration-slate-600">
            R$ 69,90
          </span>
        </p>

        <p className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-rose-800 sm:text-base">
          OFERTA SOMENTE HOJE,{' '}
          <span className="underline decoration-rose-800 decoration-2 underline-offset-4 tabular-nums">
            {todayFormatted}
          </span>
        </p>

        <div className="mt-2 flex items-baseline justify-center gap-0.5 font-display font-extrabold text-[#119A20] tabular-nums">
          <span className="mr-1 text-lg sm:text-xl">R$</span>
          <span className="text-6xl leading-none tracking-tight sm:text-7xl">24</span>
          <span className="text-2xl sm:text-3xl">,90</span>
        </div>

        <a
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#119A20] px-4 sm:gap-3 sm:px-8 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_10px_25px_-5px_rgba(17,154,32,0.5)] transition-all duration-150 hover:bg-[#0D831A] active:scale-[0.99] sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119A20]"
        >
          <ShoppingCart className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>SIM, QUERO COMEÇAR AGORA</span>
        </a>
      </div>
    </div>
  );
}
