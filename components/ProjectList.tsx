'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Magang Pendidikan Seksualitas Komprehensif", en: "Comprehensive Sexuality Education Internship" },
    description: { id: "Evaluasi Modul SETARA, perencanaan konten edukatif, dan observasi sekolah mitra.", en: "SETARA Module evaluation, educational content planning, and partner school observation." },
    framework: "YAYASAN GEMILANG SEHAT INDONESIA, 2026",
    techStack: ["Edukasi", "Evaluasi"],
  },
  {
    number: "02",
    title: { id: "Praktik Belajar Lapangan & Penelitian DBD", en: "Field Learning Practice & Dengue Research" },
    description: { id: "Studi case-control dengan 62 responden serta kegiatan promotif dan preventif.", en: "Case-control study with 62 respondents plus promotive and preventive activities." },
    framework: "PUSKESMAS SOKARAJA II & DESA BANJARANYAR, 2024 — 2025",
    techStack: ["Penelitian", "DBD"],
  },
  {
    number: "03",
    title: { id: "Pencapaian: Publikasi Artikel GESIT", en: "Achievement: GESIT Journal Publication" },
    description: { id: "Edukasi gizi dan pencegahan stunting melalui demo masak dan kunjungan rumah.", en: "Nutrition education and stunting prevention through cooking demos and home visits." },
    framework: "JURNAL PENGABDIAN MASYARAKAT BANGSA, 2025",
    techStack: ["Publikasi", "Stunting"],
  },
  {
    number: "04",
    title: { id: "Staff Komisi Legislasi", en: "Legislative Commission Staff" },
    description: { id: "Sidang paripurna, humas Sekolah Legislasi, RUU Pemira, dan RUU Kawasan Tanpa Rokok.", en: "Plenary sessions, Legislative School public relations, election and smoke-free area bills." },
    framework: "DLM FIKES, 2023",
    techStack: ["Organisasi", "Legislasi"],
  },
  {
    number: "05",
    title: { id: "Volunteer Crafting Smiles", en: "Crafting Smiles Volunteer" },
    description: { id: "Permainan kelompok dan menganyam rotan bersama anak-anak Panti Asuhan Daarul Hadlonah.", en: "Group games and rattan weaving with the children of Daarul Hadlonah Orphanage." },
    framework: "CRAFTING SMILES, 2025",
    techStack: ["Volunteer"],
  },
  {
    number: "06",
    title: { id: "Pembinaan Calon Ahli K3 Umum", en: "General OHS Expert Candidate Training" },
    description: { id: "Regulasi dan norma K3, SMK3, manajemen risiko, dan praktik kunjungan lapangan.", en: "OHS regulations and norms, SMK3, risk management, and a field visit." },
    framework: "PT MUTIARA MUTU SERTIFIKASI, 2026",
    techStack: ["AK3U", "SMK3"],
  },
  {
    number: "07",
    title: { id: "Basic Fire Fighting & Basic First Aid", en: "Basic Fire Fighting & Basic First Aid" },
    description: { id: "Penggunaan APAR, prosedur evakuasi, pembidaian, dan resusitasi jantung paru.", en: "Fire extinguisher use, evacuation procedures, splinting, and CPR." },
    framework: "PT MUTIARA MUTU SERTIFIKASI, 2026",
    techStack: ["APAR", "P3K"],
  },
  {
    number: "08",
    title: { id: "Microsoft Office Specialist", en: "Microsoft Office Specialist" },
    description: { id: "Bootcamp Excel, Word, dan PowerPoint dengan predikat Expert.", en: "Excel, Word, and PowerPoint bootcamp with Expert level." },
    framework: "KARIRNEX, 2026",
    techStack: ["Excel", "Office"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'PORTFOLIO' : 'PORTOFOLIO'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Experience, Training & Achievement' : 'Pengalaman, Pelatihan & Pencapaian'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'Internship, field learning, organisation, training, and achievement.'
            : 'Magang, praktik belajar lapangan, organisasi, pelatihan, dan pencapaian.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
