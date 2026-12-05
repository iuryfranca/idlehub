import { animate, motion, useInView } from 'motion/react';
import { ArrowRight, Check, Command, Copy, Download, ShieldCheck, Terminal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { CLONE, DOWNLOAD, ISSUES, MAC_AUTHOR, MAC_GUIDE, MAC_PR, RELEASES, REPO, base } from '../links';
import { StoreBadge } from './StoreBadge';
import { Card, Github, Mark, ReplayScope, Reveal, SectionHead, WindowsGlyph, useReplayTick } from './ui';

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const tick = useReplayTick();
  // conta de cima para baixo nos zeros (100 -> 0) e de baixo para cima no resto: o zero "chega" com movimento
  const from = to === 0 ? 100 : 0;
  useEffect(() => {
    const show = (v: number) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; };
    if (!inView) { show(from); return; } // fora da tela volta ao inicio: conta de novo toda vez que aparece
    const c = animate(from, to, { duration: 1.4, ease: [0.2, 0, 0, 1], onUpdate: show });
    return () => c.stop();
  }, [inView, tick, to, from, suffix]);
  return <span ref={ref}>{to}{suffix}</span>;
}

export function PrivacySection() {
  const { t } = useI18n();
  const items = [t('privItem1'), t('privItem2'), t('privItem3'), t('privItem4')];
  return (
    <ReplayScope id="privacidade">
    <PrivacyBody items={items} />
    </ReplayScope>
  );
}

function PrivacyBody({ items }: { items: string[] }) {
  const { t } = useI18n();
  const tick = useReplayTick();
  return (
    <section id="privacidade" className="relative scroll-mt-24 overflow-hidden py-24">
      <div aria-hidden className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHead kicker={t('privKicker')} title={t('privTitle')} sub={t('privText')} />
        <div className="grid gap-4 md:grid-cols-4 [&>*]:min-w-0">
          {[[0, '', t('privServers')], [0, '', t('privTrackers')], [0, '', t('privAds')], [100, '%', t('privOpen')]].map(([n, s, label], i) => (
            <Reveal key={label as string} delay={i * 0.06}>
              <div className="rounded-xl border border-outline-variant/60 bg-s1 p-6 text-center">
                <div className="display text-6xl font-semibold text-primary tabular-nums"><CountUp to={n as number} suffix={s as string} /></div>
                <div className="mt-2 text-on-surface-variant">{label}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-10 max-w-2xl">
          <ul className="flex flex-col gap-3">
            {items.map((it, i) => (
              <motion.li key={`${it}-${tick}`} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.8 }} transition={{ delay: 0.15 + i * 0.12 }}
                className="flex items-center gap-3 rounded-2xl bg-s1 px-4 py-3 text-on-surface">
                <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ amount: 0.8 }} transition={{ delay: 0.35 + i * 0.12, type: 'spring', stiffness: 500, damping: 18 }}
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-[#76daa1] text-[#003920]"><Check className="size-4" strokeWidth={3} /></motion.span>
                {it}
              </motion.li>
            ))}
          </ul>
          <a href={`${base}privacidade.html`} className="group mx-auto mt-8 flex w-fit items-center gap-2 text-primary">
            <ShieldCheck className="size-4" />{t('privLink')}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function CopyBlock() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CLONE); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* sem permissao */ }
  };
  return (
    <div className="relative mt-auto w-full min-w-0 rounded-2xl bg-s0 p-4 pt-12 font-mono text-[12.5px] leading-6 text-on-surface">
      <div className="no-scrollbar overflow-x-auto whitespace-pre">{CLONE.split('\n').map((l) => <div key={l}><span className="select-none text-on-surface-variant">$ </span>{l}</div>)}</div>
      <button onClick={copy} className="state absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-outline-variant px-3 py-1.5 font-sans text-xs text-on-surface">
        {done ? <Check className="size-3.5 text-[#76daa1]" /> : <Copy className="size-3.5" />}{done ? t('copied') : t('copy')}
      </button>
    </div>
  );
}

export function DownloadSection() {
  return <ReplayScope id="baixar"><DownloadBody /></ReplayScope>;
}

function DownloadBody() {
  const { t } = useI18n();
  return (
    <section id="baixar" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
      <SectionHead kicker={t('dlKicker')} title={t('dlTitle')} />
      {/* [&>*]:min-w-0: itens da grade podem encolher (senao o bloco de codigo alarga a pagina no celular) */}
      <div className="grid gap-4 md:grid-cols-5 [&>*]:min-w-0">
        <Reveal className="md:col-span-3 md:row-span-2">
          <div className="relative h-full overflow-hidden rounded-xl bg-primary-container p-8 text-on-primary-container">
            <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl" />
            <span className="grid size-12 place-items-center rounded-2xl bg-primary text-on-primary"><WindowsGlyph className="size-5" /></span>
            <h3 className="mt-6 text-3xl font-semibold tracking-tight">{t('dlStoreTitle')}</h3>
            <p className="mt-2 max-w-md opacity-85">{t('dlStoreText')}</p>
            <StoreBadge className="mt-8" />
            <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
              {['Windows 10/11', 'x64', t('dlFree'), 'MIT'].map((c) => <span key={c} className="rounded-full border border-on-primary-container/25 px-3 py-1">{c}</span>)}
            </div>
          </div>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.06}>
          <Card className="h-full">
            <span className="grid size-10 place-items-center rounded-2xl bg-secondary-container text-on-secondary-container"><Download className="size-5" /></span>
            <h3 className="mt-4 text-xl font-semibold text-on-surface">{t('dlExeTitle')}</h3>
            <p className="mt-1 text-on-surface-variant">{t('dlExeText')}</p>
            <p className="mt-2 text-sm text-on-surface-variant opacity-80">{t('dlExeNote')}</p>
            <a href={DOWNLOAD} className="mt-4 inline-flex items-center gap-2 text-primary">{t('dlExeBtn')} <ArrowRight className="size-4" /></a>
          </Card>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.12}>
          <Card className="h-full">
            <span className="grid size-10 place-items-center rounded-2xl bg-secondary-container text-on-secondary-container"><Command className="size-5" /></span>
            <h3 className="mt-4 text-xl font-semibold text-on-surface">{t('dlMacTitle')}</h3>
            <p className="mt-1 text-on-surface-variant">{t('dlMacText')}</p>
            <p className="mt-2 text-sm text-on-surface-variant opacity-80">{t('dlMacNote')}</p>
            <a href={MAC_GUIDE} className="mt-4 inline-flex items-center gap-2 text-primary">{t('dlMacBtn')} <ArrowRight className="size-4" /></a>
            <p className="mt-4 text-xs text-on-surface-variant">
              {t('dlMacCredit')} <a href={MAC_AUTHOR.url} className="font-medium text-on-surface underline-offset-2 hover:underline">@{MAC_AUTHOR.name}</a> · <a href={MAC_PR} className="underline-offset-2 hover:underline">{t('dlMacPr')} #1</a>
            </p>
          </Card>
        </Reveal>
        <Reveal className="md:col-span-5" delay={0.18}>
          <Card className="h-full">
            <span className="grid size-10 place-items-center rounded-2xl bg-secondary-container text-on-secondary-container"><Terminal className="size-5" /></span>
            <h3 className="mt-4 text-xl font-semibold text-on-surface">{t('dlSrcTitle')}</h3>
            <p className="mb-4 mt-1 text-on-surface-variant">{t('dlSrcText')}</p>
            <CopyBlock />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-outline-variant/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Mark className="size-8" />
          <div><div className="font-semibold text-on-surface">IdleHub</div><div className="text-sm text-on-surface-variant">{t('footMade')}</div></div>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-on-surface-variant">
          <a className="hover:text-on-surface" href={base}>{t('footHome')}</a>
          <a className="hover:text-on-surface" href={`${base}privacidade.html`}>{t('footPrivacy')}</a>
          <a className="hover:text-on-surface" href={RELEASES}>{t('footReleases')}</a>
          <a className="flex items-center gap-1.5 hover:text-on-surface" href={REPO}><Github className="size-4" />GitHub</a>
          <a className="hover:text-on-surface" href={ISSUES}>Issues</a>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-10 text-xs text-on-surface-variant">{t('footNote')}</p>
    </footer>
  );
}
