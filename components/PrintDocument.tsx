'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import cfg from '@/lib/print.json'

/**
 * Versi PDF (halaman /cetak). Berkas PDF dibuat dari halaman ini dengan `npm run pdf`,
 * lalu diunduh lewat tombol "PDF" di header. 12 halaman A4 lanskap, tema hijau.
 */
const INK = '#0a0a0a'
const PAPER = '#f0f0f0'
const EM = '#10b981'
const EMB = '#34d399'
const EMD = '#047857'
const EMX = '#022c22'
const G = '#059669'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'
const GREEN_BG = `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`
const TOTAL = 12
const PH = '209.6mm'
const ACT_PHOTOS = [7, 4, 1] // jumlah foto tiap pelatihan

const list = (n: number, from = 1) => Array.from({ length: n }, (_, k) => k + from)
const parts = (s: string) => s.split('|').map((x) => x.trim()).filter(Boolean)
const dash = (s: string) => s.replace(/\s—\s/g, ' – ')

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

type Tone = 'paper' | 'dark' | 'green'
const pal = (tone: Tone) =>
  tone === 'paper'
    ? { bg: PAPER, fg: INK, acc: G, soft: MUTED, body: '#222' }
    : { bg: tone === 'dark' ? INK : GREEN_BG, fg: '#fff', acc: EMB, soft: tone === 'dark' ? '#a3a3a3' : '#a7f3d0', body: tone === 'dark' ? '#e5e5e5' : '#ecfdf5' }

function Page({ n, tone, foot, children }: { n: number; tone: Tone; foot?: string; children: ReactNode }) {
  const p = pal(tone)
  const footer = foot ?? (tone === 'paper' ? MUTED : tone === 'dark' ? '#8a8a8a' : '#6ee7b7')
  return (
    <section className="pd-page" style={{ background: p.bg, color: p.fg }}>
      <div className="pd-body">
        <Waves c={tone === 'paper' ? INK : EMB} o={tone === 'paper' ? 0.06 : 0.14} />
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>{cfg.namaLengkap.toUpperCase()}, {cfg.gelar}</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

function Giant({ text, id, em, fade = 0.92 }: { text: string; id: string; em: number; fade?: number }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={EMB} />
          <stop offset="0.38" stopColor={EMB} />
          <stop offset={fade} stopColor={EMB} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Photo = ({ src, w, h, pos = 'center', fit = 'cover', style }: { src: string; w: string; h: string; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: fit, objectPosition: pos, display: 'block', flex: 'none', ...style }} />
)
const Label = ({ children, c }: { children: ReactNode; c: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)
const Title = ({ children, size = '28pt' }: { children: ReactNode; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, fontWeight: 700, lineHeight: 1.04, textTransform: 'uppercase', marginTop: 3 }}>{children}</h2>
)

function Head({ label, title, sub, tone }: { label: string; title: string; sub?: string; tone: Tone }) {
  const p = pal(tone)
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '10mm' }}>
      <div>
        <Label c={p.acc}>{label}</Label>
        <Title>{title}</Title>
      </div>
      {sub ? <p style={{ fontSize: '9pt', lineHeight: 1.5, maxWidth: '110mm', textAlign: 'right', color: p.soft, marginBottom: 2 }}>{sub}</p> : null}
    </div>
  )
}

function Bullets({ text, size, color }: { text: string; size: string; color: string }) {
  return (
    <ul style={{ marginTop: 7, paddingLeft: 11, fontSize: size, lineHeight: 1.5, listStyle: 'square', color }}>
      {parts(text).map((x) => <li key={x} style={{ marginBottom: 4 }}>{x}</li>)}
    </ul>
  )
}

export default function PrintDocument() {
  const { t } = useLanguage()

  // keterangan satu pengalaman (kolom kiri)
  const Info = ({ prefix, i, tone, size = '10pt' }: { prefix: string; i: number; tone: Tone; size?: string }) => {
    const p = pal(tone)
    return (
      <div>
        <Label c={p.acc}>{t(`${prefix}.label`)}</Label>
        <Title size="23pt">{t(`${prefix}.${i}.inst`)}</Title>
        <p style={{ fontFamily: OSW, fontSize: '15pt', fontWeight: 600, color: p.acc, marginTop: 8 }}>{dash(t(`${prefix}.${i}.period`))}</p>
        <h3 style={{ fontSize: '13.5pt', fontWeight: 800, marginTop: 5, lineHeight: 1.2 }}>{t(`${prefix}.${i}.role`)}</h3>
        <p style={{ fontSize: '8.8pt', fontWeight: 700, color: p.soft, marginTop: 4, lineHeight: 1.4 }}>{[t(`${prefix}.${i}.sub`), t(`${prefix}.${i}.loc`)].filter(Boolean).join(' · ')}</p>
        <Bullets text={t(`${prefix}.${i}.desc`)} size={size} color={p.body} />
        <p style={{ fontSize: '8.6pt', fontWeight: 800, color: p.acc, marginTop: 8, lineHeight: 1.6 }}>{parts(t(`${prefix}.${i}.tags`)).join('  ·  ')}</p>
      </div>
    )
  }

  const Cert = ({ i, h, tone }: { i: number; h: string; tone: Tone }) => {
    const p = pal(tone)
    return (
      <div>
        <div style={{ background: '#fff', padding: '1.6mm', borderRadius: '1.5mm', boxShadow: '0 3mm 7mm rgba(0,0,0,.2)' }}>
          <Photo src={`/galeri/cert-${i}.jpg`} w="100%" h={h} fit="contain" />
        </div>
        <p style={{ fontSize: 6.8, letterSpacing: '0.18em', fontWeight: 800, color: p.acc, marginTop: 9 }}>{[t(`award.${i}.cat`), t(`award.${i}.year`)].filter(Boolean).join(' · ')}</p>
        <h3 style={{ fontFamily: OSW, fontSize: '13pt', fontWeight: 700, lineHeight: 1.14, textTransform: 'uppercase', marginTop: 4 }}>{t(`award.${i}.title`)}</h3>
        <p style={{ fontSize: '8.4pt', fontWeight: 700, color: p.soft, marginTop: 3 }}>{t(`award.${i}.issuer`)}</p>
        <p style={{ fontSize: '8.4pt', lineHeight: 1.48, color: p.body, marginTop: 3 }}>{t(`award.${i}.desc`)}</p>
      </div>
    )
  }

  return (
    <div className="print-doc">
      {/* 1. Sampul */}
      <Page n={1} tone="dark">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.62) 0%, rgba(16,185,129,.18) 48%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>{cfg.tahun}</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '-6.4mm', transform: 'translateX(-50%)', height: '136mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '86mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.06, textTransform: 'uppercase', marginTop: 2 }}>{cfg.namaBaris.map((b) => <span key={b} style={{ display: 'block' }}>{b}</span>)}</p>
            <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 600, color: EMB, marginTop: 4 }}>{cfg.gelar}</p>
            <p style={{ fontSize: '9.4pt', lineHeight: 1.5, marginTop: 8, maxWidth: '80mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '82mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '18pt', fontWeight: 600, lineHeight: 1.15, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.6pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang */}
      <Page n={2} tone="paper" foot={INK}>
        <div style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '126mm', height: PH, background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }} />
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <Title size="29pt">{t('about.title')}</Title>
            <p style={{ fontSize: '9.8pt', lineHeight: 1.62, marginTop: 12, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '12pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 13, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {['ipk', 'medal', 'org', 'toefl'].map((k) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '36pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{t(`metric.${k}.v`)}</p>
                  <p style={{ fontSize: 7.4, letterSpacing: '0.12em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label c={G}>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {list(4).map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '5mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '20mm' }}>{t('about.current.label')}</p>
              {list(3).map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan */}
      <Page n={3} tone="dark">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 104mm', gap: '12mm', height: '100%', alignItems: 'center' }}>
          <div>
            <Label c={EMB}>{t('education.title')} · {t('education.label')}</Label>
            <p style={{ fontFamily: OSW, fontSize: '20pt', fontWeight: 600, color: EMB, marginTop: 12 }}>{dash(t('education.1.period'))}</p>
            <h2 style={{ fontFamily: OSW, fontSize: '32pt', fontWeight: 700, lineHeight: 1.08, textTransform: 'uppercase', marginTop: 4 }}>{t('education.1.institution')}</h2>
            <p style={{ fontSize: '15pt', fontWeight: 800, color: '#d1fae5', marginTop: 10 }}>{t('education.1.program')}</p>
            <div style={{ display: 'flex', gap: '8mm', alignItems: 'center', marginTop: 16 }}>
              <div style={{ width: '33mm', height: '33mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-8deg)', flex: 'none' }}>
                <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '23pt', lineHeight: 1 }}>{t('education.1.gpa')}</span>
                <span style={{ fontSize: 6.6, letterSpacing: '0.14em', fontWeight: 800, marginTop: 2 }}>{t('education.gpa.label')}</span>
              </div>
              <div>
                <p style={{ fontSize: '10pt', lineHeight: 1.55, color: '#e5e5e5', maxWidth: '100mm' }}>{t('education.1.desc')}</p>
                <Bullets text={list(4).map((h) => t(`education.1.h${h}`)).join('|')} size="9.4pt" color="#e5e5e5" />
              </div>
            </div>
          </div>
          <Photo src="/galeri/edu-1-1.jpg" w="104mm" h="138.7mm" style={{ borderRadius: '6mm', border: `0.5mm solid ${EM}` }} />
        </div>
      </Page>

      {/* 4–5. Pengalaman */}
      <Page n={4} tone="paper">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '106mm 1fr', gap: '10mm', height: '100%' }}>
          <Info prefix="work" i={1} tone="paper" size="9.4pt" />
          <div style={{ alignSelf: 'center' }}>
            <Photo src="/galeri/work-1-4.jpg" w="153mm" h="86mm" style={{ borderRadius: '5mm' }} />
            <div style={{ display: 'flex', gap: '3mm', marginTop: '3mm', width: '153mm' }}>
              {[1, 5].map((m) => <Photo key={m} src={`/galeri/work-1-${m}.jpg`} w="75.0mm" h="52mm" style={{ borderRadius: '3mm' }} />)}
            </div>
          </div>
        </div>
      </Page>

      <Page n={5} tone="green">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '106mm 1fr', gap: '10mm', height: '100%' }}>
          <Info prefix="work" i={2} tone="green" size="9.4pt" />
          <div style={{ alignSelf: 'center' }}>
            <Photo src="/galeri/work-2-1.jpg" w="153mm" h="86mm" style={{ borderRadius: '5mm' }} />
            <div style={{ display: 'flex', gap: '3mm', marginTop: '3mm', width: '153mm' }}>
              {[2, 4, 5].map((m) => <Photo key={m} src={`/galeri/work-2-${m}.jpg`} w="49.0mm" h="40mm" style={{ borderRadius: '3mm' }} />)}
            </div>
          </div>
        </div>
      </Page>

      {/* 6. Pelatihan AK3U beserta kunjungan lapangan */}
      <Page n={6} tone="dark">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '100mm 1fr', gap: '10mm', height: '100%' }}>
          <Info prefix="act" i={1} tone="dark" size="10pt" />
          <div style={{ alignSelf: 'center', width: '159mm' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3mm' }}>
              <Photo src="/galeri/act-1-2.jpg" w="159mm" h="86mm" style={{ borderRadius: '5mm', gridColumn: '1 / span 2' }} />
              {[1, 3, 4, 5].map((m) => <Photo key={m} src={`/galeri/act-1-${m}.jpg`} w="78mm" h="40mm" style={{ borderRadius: '3mm' }} />)}
            </div>
          </div>
        </div>
      </Page>

      {/* 7. Pelatihan tanggap darurat */}
      <Page n={7} tone="paper">
        <div style={{ position: 'relative' }}>
          <Head tone="paper" label={t('act.label')} title={t('act.title')} sub={t('act.subtitle')} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11mm', marginTop: '7mm' }}>
            {[2, 3].map((i) => {
              const n = ACT_PHOTOS[i - 1]
              return (
                <div key={i}>
                  <Photo src={`/galeri/act-${i}-1.jpg`} w="129mm" h={n > 1 ? '62mm' : '93mm'} style={{ borderRadius: '4mm' }} />
                  {n > 1 ? (
                    <div style={{ display: 'flex', gap: '3mm', marginTop: '3mm' }}>
                      {list(n - 1, 2).map((m) => (
                        <Photo key={m} src={`/galeri/act-${i}-${m}.jpg`} w={`calc((129mm - ${(n - 2) * 3}mm) / ${n - 1})`} h="28mm" style={{ borderRadius: '3mm' }} />
                      ))}
                    </div>
                  ) : null}
                  <p style={{ fontFamily: OSW, fontSize: '13pt', fontWeight: 600, color: G, marginTop: 9 }}>{dash(t(`act.${i}.period`))}</p>
                  <h3 style={{ fontFamily: OSW, fontSize: '18pt', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.14, marginTop: 3 }}>{t(`act.${i}.inst`)}</h3>
                  <p style={{ fontSize: '8.8pt', fontWeight: 700, color: MUTED, marginTop: 2 }}>{t(`act.${i}.role`)} · {t(`act.${i}.sub`)}</p>
                  <Bullets text={t(`act.${i}.desc`)} size="9.2pt" color="#222" />
                </div>
              )
            })}
          </div>
        </div>
      </Page>

      {/* 8. Organisasi */}
      <Page n={8} tone="dark">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '112mm 1fr', gap: '11mm', height: '100%' }}>
          <Info prefix="org" i={1} tone="dark" size="10pt" />
          <div style={{ alignSelf: 'center', width: '145mm' }}>
            <Photo src="/galeri/org-1-1.jpg" w="145mm" h="81.6mm" style={{ borderRadius: '5mm' }} />
            <div style={{ marginTop: '5mm', background: `linear-gradient(150deg, ${EM} 0%, ${EMD} 100%)`, borderRadius: '5mm', padding: '7mm 8mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 700, color: INK }}>{t('org.2.period')}</p>
              <h3 style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.1, marginTop: 2 }}>{t('org.2.inst')}</h3>
              <p style={{ fontSize: '10pt', fontWeight: 700, marginTop: 4 }}>{t('org.2.role')} · {t('org.2.sub')}</p>
              <p style={{ fontSize: '10pt', lineHeight: 1.5, marginTop: 6 }}>{parts(t('org.2.desc')).join(' ')}</p>
            </div>
          </div>
        </div>
      </Page>

      {/* 9. Sertifikat pelatihan K3 */}
      <Page n={9} tone="paper">
        <div style={{ position: 'relative' }}>
          <Head tone="paper" label={t('awards.label')} title={t('awards.title')} sub={t('awards.sub')} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '7mm' }}>
            {[1, 2, 3].map((i) => <Cert key={i} i={i} h="108mm" tone="paper" />)}
          </div>
        </div>
      </Page>

      {/* 10. Sertifikat lain & publikasi */}
      <Page n={10} tone="green">
        <div style={{ position: 'relative' }}>
          <Head tone="green" label={t('awards.label')} title={t('awards.title')} sub="2 / 2" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '9mm' }}>
            {[4, 5, 6].map((i) => <Cert key={i} i={i} h="90mm" tone="green" />)}
          </div>
        </div>
      </Page>

      {/* 11. Keahlian */}
      <Page n={11} tone="paper">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '122mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <Title>{t('skills.title')}</Title>
            <p style={{ fontSize: '12.5pt', lineHeight: 1.5, marginTop: 10, fontWeight: 600, color: '#f0f0f0' }}>{t('skills.desc')}</p>
            {list(2).map((i) => (
              <div key={i} style={{ marginTop: '7mm' }}>
                <p style={{ fontSize: 8.2, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '10.4pt', lineHeight: 1.5, marginTop: 6, color: '#bdbdbd' }}>{t(`skills.card${i}.desc`)}</p>
                <p style={{ fontSize: '9.6pt', lineHeight: 1.7, marginTop: 5, fontWeight: 700 }}>
                  {parts(t(`skills.card${i}.tags`)).map((s, k) => <span key={s}>{k ? <span style={{ color: EM }}>  /  </span> : null}{s}</span>)}
                </p>
              </div>
            ))}
          </div>
          <div>
            <Label c={G}>{t('personal.soft.label')}</Label>
            <Title size="24pt">{t('personal.soft.title')}</Title>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6mm 7mm', marginTop: '7mm' }}>
              {list(6).map((i) => (
                <div key={i}>
                  <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.2, minHeight: '10mm' }}>{t(`personal.soft.${i}.t`)}</p>
                  <p style={{ fontSize: '8.8pt', lineHeight: 1.46, color: '#333', borderTop: `2px solid ${EM}`, paddingTop: 3 }}>{t(`personal.soft.${i}.d`)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '9mm', background: EM, color: INK, borderRadius: '5mm', padding: '5mm 7mm' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800 }}>{t('personal.hard.label')}</p>
              {list(4).map((i) => (
                <div key={i} style={{ marginTop: 6 }}>
                  <p style={{ fontFamily: OSW, fontSize: '12.5pt', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.15 }}>{t(`personal.sw.${i}.n`)}</p>
                  <p style={{ fontSize: '8.4pt', fontWeight: 600, marginTop: 1 }}>{t(`personal.sw.${i}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* 12. Kontak */}
      <Page n={12} tone="dark">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.6) 0%, rgba(16,185,129,.16) 50%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '232mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '132mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '132mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '140mm', display: 'grid', gap: '3.2mm' }}>
            {[
              ['EMAIL', cfg.email, `mailto:${cfg.email}`],
              ['WHATSAPP', cfg.telepon, `https://wa.me/${cfg.wa}`],
              ['LINKEDIN', cfg.linkedin, `https://www.${cfg.linkedin}`],
              [t('contact.location'), t('contact.city'), ''],
            ].map(([k, v, href], idx) => (
              <a key={k} href={href || undefined} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.7mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff', textDecoration: 'none' }}>
                <span style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</span>
                <span style={{ fontSize: '12pt', fontWeight: 700 }}>{v}</span>
              </a>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '8mm', bottom: '-6.4mm', height: '128mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
