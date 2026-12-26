import type React from 'react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONTENT } from './content';
import { EASE, Label, MaskLines } from './ui';

export const FORMSPREE_URL = 'https://formspree.io/f/mjkebwwp';
const EMAIL = 'horakpremysl85@gmail.com';

type Status = 'idle' | 'sending' | 'success' | 'error';

const fieldCls =
  'peer w-full bg-transparent border-0 border-b border-paper/30 rounded-none px-0 pt-7 pb-3 text-lg sm:text-xl text-paper placeholder-transparent focus:outline-none focus:border-clay transition-colors';
const labelCls =
  'pointer-events-none absolute left-0 top-1 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70 transition-colors peer-focus:text-clay';

export function ContactSection() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].contact;
  const f = c.form;
  const [status, setStatus] = useState<Status>('idle');
  const [topic, setTopic] = useState(f.topics[0]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setTopic(f.topics[0]);
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const [first, ...rest] = c.title.split(' ');

  return (
    <section id="contact" className="bg-ink text-paper px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pt-28 sm:pt-40 lg:pt-48 pb-20 sm:pb-28 lg:pb-32">
      <Label className="text-paper/70 mb-10">{c.label}</Label>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9]">
            <MaskLines lines={[first, <span key="r" className="text-clay">{rest.join(' ')}</span>]} />
          </h2>
          <p className="mt-8 text-lg text-paper/75 max-w-md leading-relaxed">{c.intro}</p>
          <div className="mt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70 mb-3">{c.direct}</p>
            <a href={`mailto:${EMAIL}`} className="font-display text-2xl sm:text-4xl link-line pb-1 break-all">
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="h-full flex flex-col justify-center gap-6 border-t border-paper/20 pt-10"
                role="status"
              >
                <p className="font-display text-4xl sm:text-5xl">
                  <span className="text-clay">{f.success}</span>
                </p>
                <p className="text-paper/75 text-lg">{f.successText}</p>
                <button type="button" onClick={() => setStatus('idle')} className="self-start font-mono text-[11px] uppercase tracking-[0.18em] link-line pb-1">
                  {f.again}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                action={FORMSPREE_URL}
                method="POST"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value={lang === 'cs' ? 'Nová zpráva z webu premyslhorak.cz' : 'New message from premyslhorak.cz'}
                />
                <input type="text" name="_gotcha" autoComplete="off" tabIndex={-1} className="hidden" aria-hidden />

                <fieldset>
                  <legend className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70 mb-4">{f.topic}</legend>
                  <div className="flex flex-wrap gap-2">
                    {f.topics.map((t) => (
                      <label
                        key={t}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-clay ${
                          topic === t ? 'bg-paper text-ink border-paper' : 'border-paper/30 hover:border-paper'
                        }`}
                      >
                        <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="relative">
                    <input id="c-name" name="name" type="text" autoComplete="name" placeholder={f.name} className={fieldCls} />
                    <label htmlFor="c-name" className={labelCls}>
                      {f.name}
                    </label>
                  </div>
                  <div className="relative">
                    <input id="c-email" name="email" type="email" required autoComplete="email" placeholder={f.email} className={fieldCls} />
                    <label htmlFor="c-email" className={labelCls}>
                      {f.email} <span className="text-clay">*</span>
                    </label>
                  </div>
                </div>
                <div className="relative">
                  <textarea id="c-message" name="message" required rows={4} placeholder={f.message} className={`${fieldCls} resize-y min-h-[7rem]`} />
                  <label htmlFor="c-message" className={labelCls}>
                    {f.message} <span className="text-clay">*</span>
                  </label>
                </div>

                {status === 'error' && (
                  <p role="alert" className="rounded-md bg-clay/15 border border-clay/50 px-4 py-3 text-sm text-paper">
                    {f.error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
                  <p className="text-xs text-paper/65 max-w-xs">
                    {f.gdpr}{' '}
                    <a href="/ochrana-soukromi" className="underline hover:text-paper">
                      {lang === 'cs' ? 'Ochrana soukromí' : 'Privacy policy'}
                    </a>
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative inline-flex items-center gap-4 rounded-full bg-clay text-ink pl-7 pr-2 py-2 text-base font-medium overflow-hidden disabled:opacity-60"
                  >
                    <span className="relative z-10">{status === 'sending' ? f.sending : f.submit}</span>
                    <span className="relative z-10 grid place-items-center w-11 h-11 rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="w-5 h-5" aria-hidden />
                    </span>
                    <span className="absolute inset-0 bg-paper translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" aria-hidden />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
