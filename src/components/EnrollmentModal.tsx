import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Lock, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/landingContent';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormErrors {
  name?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function EnrollmentModal({ isOpen, onClose }: EnrollmentModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um WhatsApp válido com DDD.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const params = new URLSearchParams({
      name: name.trim(),
      email: email.trim(),
      phone: phone.replace(/\D/g, ''),
      produto: 'plataforma-ec',
    });

    const destination = `https://lps.exercicioemcasa.com.br/escolha-seu-plano?${params.toString()}`;

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedUrl(destination);
    }, 350);
  };

  const handleResetAndClose = () => {
    setSubmittedUrl(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-purple-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enrollment-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-purple-800 via-purple-900 to-fuchsia-800 p-6 text-white shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Fechar janela de inscrição"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-5">
          {!logoFailed ? (
            <img
              src={BRAND_ASSETS.logoPopup}
              alt="Exercício em Casa"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-7 w-auto object-contain"
            />
          ) : (
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Exercício em Casa
            </span>
          )}
        </div>

        {submittedUrl ? (
          <div className="space-y-4 py-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2
              id="enrollment-modal-title"
              className="font-display text-3xl font-bold leading-tight text-white"
            >
              Cadastro confirmado, {name.split(' ')[0]}!
            </h2>
            <p className="text-sm leading-relaxed text-purple-100">
              Seus dados foram preparados com segurança para prosseguir para a escolha do seu plano com a condição especial de R$ 24,90.
            </p>
            <div className="pt-2 space-y-3">
              <a
                href={submittedUrl}
                target="_top"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#119A20] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-colors hover:bg-[#0D831A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Escolher meu plano agora
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full cursor-pointer py-2 text-xs font-medium text-purple-200 underline-offset-4 hover:text-white hover:underline"
              >
                Voltar para a página
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2
              id="enrollment-modal-title"
              className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
            >
              Pronta para{' '}
              <span className="block text-fuchsia-300">começar?</span>
            </h2>
            <p className="mt-3 text-base font-medium leading-snug text-purple-100">
              Seu corpo em forma e saudável sem pisar na academia!
            </p>
            <p className="mt-4 text-sm text-purple-200">
              Preencha seus dados para prosseguir:
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="lead-name" className="sr-only">
                  Seu nome
                </label>
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Digite seu nome"
                  className="w-full rounded-lg border border-purple-200/40 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-amber-200">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="lead-email" className="sr-only">
                  Seu e-mail
                </label>
                <input
                  id="lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="Digite seu e-mail"
                  className="w-full rounded-lg border border-purple-200/40 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-amber-200">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="lead-phone" className="sr-only">
                  Seu WhatsApp
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatBrazilPhone(e.target.value));
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="(xx) xxxxx-xxxx"
                  className="w-full rounded-lg border border-purple-200/40 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-amber-200">{errors.phone}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#119A20] px-6 py-3.5 text-lg font-bold text-white shadow-lg transition-all duration-150 hover:bg-[#0D831A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isSubmitting ? 'Preparando acesso...' : 'Quero começar'}
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-purple-200">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Seus dados estão protegidos · Pagamento 100% seguro
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
