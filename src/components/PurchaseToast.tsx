import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

const RECENT_BUYERS = [
  { name: 'Mariana S.', action: 'garantiu o Programa!', time: 'há poucos segundos' },
  { name: 'Camila R.', action: 'garantiu o Acesso!', time: 'há 1 minuto' },
  { name: 'Juliana M.', action: 'garantiu o Programa!', time: 'há 3 minutos' },
  { name: 'Fernanda C.', action: 'garantiu o Acesso!', time: 'há poucos segundos' },
  { name: 'Patrícia L.', action: 'garantiu o Programa!', time: 'há 2 minutos' },
  { name: 'Beatriz A.', action: 'garantiu o Acesso!', time: 'há 4 minutos' },
  { name: 'Larissa P.', action: 'garantiu o Programa!', time: 'há poucos segundos' },
  { name: 'Renata G.', action: 'garantiu o Acesso!', time: 'há 6 minutos' },
];

export function PurchaseToast() {
  const [hasReachedMiddle, setHasReachedMiddle] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [buyerIndex, setBuyerIndex] = useState(
    () => Math.floor(Math.random() * RECENT_BUYERS.length),
  );

  useEffect(() => {
    const checkScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = window.scrollY / scrollable;
      if (progress >= 0.4) {
        setHasReachedMiddle(true);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  useEffect(() => {
    if (!hasReachedMiddle || isDismissed) {
      setIsVisible(false);
      return;
    }

    let activeTimeoutId: number | undefined;
    let isCancelled = false;

    const showDuration = () => Math.floor(4800 + Math.random() * 1700); // 4.8s - 6.5s
    const gapDuration = () => Math.floor(10000 + Math.random() * 12000); // 10s - 22s

    const scheduleCycle = (initialDelayMs: number) => {
      activeTimeoutId = window.setTimeout(() => {
        if (isCancelled) return;
        setBuyerIndex((prev) => {
          let next = Math.floor(Math.random() * RECENT_BUYERS.length);
          if (next === prev) {
            next = (prev + 1) % RECENT_BUYERS.length;
          }
          return next;
        });
        setIsVisible(true);

        activeTimeoutId = window.setTimeout(() => {
          if (isCancelled) return;
          setIsVisible(false);
          scheduleCycle(gapDuration());
        }, showDuration());
      }, initialDelayMs);
    };

    const initialAppearDelay = Math.floor(900 + Math.random() * 1400);
    scheduleCycle(initialAppearDelay);

    return () => {
      isCancelled = true;
      if (activeTimeoutId !== undefined) {
        window.clearTimeout(activeTimeoutId);
      }
    };
  }, [hasReachedMiddle, isDismissed]);

  if (!hasReachedMiddle || isDismissed) {
    return null;
  }

  const current = RECENT_BUYERS[buyerIndex] ?? RECENT_BUYERS[0]!;

  return (
    <aside
      aria-live="polite"
      className={`fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-[340px] transition-all duration-300 sm:left-5 sm:right-auto sm:mx-0 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="relative flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/95 p-3 pr-9 shadow-[0_14px_38px_-10px_rgba(30,16,48,0.28)] backdrop-blur-sm">
        <div className="relative h-14 w-14 shrink-0">
          <img
            src="/assets/aistudio/Corpo_Slim__Transforme_Seu_Corpo_86097959.png"
            alt="Programa Corpo Slim"
            className="h-14 w-14 rounded-xl border border-purple-100 object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow-sm"
          >
            <Check className="h-3 w-3 stroke-[3]" />
          </span>
        </div>

        <div className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-sm font-bold text-slate-900">
              {current.name}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
              <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
              VERIFICADO
            </span>
          </div>
          <p className="mt-0.5 text-sm font-medium leading-tight text-slate-600">
            {current.action}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">{current.time}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          aria-label="Fechar notificação"
          className="absolute top-2.5 right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
