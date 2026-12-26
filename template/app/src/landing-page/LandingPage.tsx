import { useState } from "react";
import brandMark from "../client/static/logo.svg";
import { Link as WaspLink, routes } from "wasp/client/router";
import { ArrowUpRight, Menu, X, Globe2, Truck, HardHat, HeartPulse, FileText, ShieldCheck, Network, ChevronDown } from "lucide-react";

type Language = "en" | "ar";

const copy = {
  en: {
    nav: ["About", "Divisions", "Approach", "Contact"],
    eyebrow: "A Saudi-rooted enterprise",
    title: "Building what’s next.\nWith purpose.",
    intro: "VIVANTIA NOVA brings connected thinking to essential industries — creating a stronger foundation for the businesses, infrastructure and communities of tomorrow.",
    explore: "Explore our divisions",
    contact: "Start a conversation",
    scroll: "Discover VIVANTIA NOVA",
    aboutLabel: "Who we are",
    aboutTitle: "Progress is never built alone.",
    aboutText: "We are shaping a connected enterprise across essential sectors. Our approach combines clear standards, considered execution and a long-term view of the opportunities shaping Saudi Arabia and the wider region.",
    divisionsLabel: "Our areas of focus",
    divisionsTitle: "Four fields. One forward vision.",
    divisionsText: "A connected portfolio designed around the needs of a changing economy.",
    approachLabel: "How we work",
    approachTitle: "Clarity in every move.",
    pillars: [
      ["Purpose-led", "We begin with the real need, then align people, resources and priorities around meaningful outcomes."],
      ["Disciplined execution", "Thoughtful planning, clear ownership and consistent standards guide every stage of delivery."],
      ["Connected thinking", "We look beyond individual projects to build relationships and capabilities that create lasting value."]
    ],
    contactLabel: "Let’s move forward",
    contactTitle: "Have a project in mind?",
    contactText: "Tell us what you’re working towards. Our team would be glad to hear from you.",
    email: "Email our team",
    footer: "A connected vision for a changing world.",
    planned: "Future development",
    logistics: "Logistics",
    logisticsText: "Moving goods, information and opportunity through dependable logistics thinking and coordinated operations.",
    construction: "Construction",
    constructionText: "Supporting the built environment through structured project delivery and a focus on quality.",
    medical: "Medical",
    medicalText: "A planned area of development, subject to the required licensing, partnerships and operational readiness.",
    contracts: "Contracts",
    contractsText: "A focus on structured commercial relationships, contract coordination and responsible delivery."
  },
  ar: {
    nav: ["من نحن", "قطاعاتنا", "منهجيتنا", "تواصل معنا"],
    eyebrow: "منشأة متجذرة في المملكة",
    title: "نبني ملامح الغد.\nبرؤية هادفة.",
    intro: "تجمع فيفانتيا نوفا بين الرؤية المتكاملة والقطاعات الحيوية، لتأسيس قاعدة أقوى للأعمال والبنية التحتية ومجتمعات المستقبل.",
    explore: "اكتشف قطاعاتنا",
    contact: "ابدأ التواصل",
    scroll: "اكتشف فيفانتيا نوفا",
    aboutLabel: "من نحن",
    aboutTitle: "التقدم لا يُبنى بمعزل عن الآخرين.",
    aboutText: "نعمل على بناء منظومة مترابطة عبر قطاعات حيوية. ويجمع نهجنا بين وضوح المعايير ودقة التنفيذ والنظرة طويلة المدى للفرص التي ترسم مستقبل المملكة والمنطقة.",
    divisionsLabel: "مجالات تركيزنا",
    divisionsTitle: "أربعة مجالات. رؤية واحدة نحو المستقبل.",
    divisionsText: "محفظة مترابطة صُممت لتواكب احتياجات اقتصاد متجدد.",
    approachLabel: "كيف نعمل",
    approachTitle: "وضوح في كل خطوة.",
    pillars: [
      ["العمل برؤية هادفة", "نبدأ بفهم الاحتياج الفعلي، ثم نوائم الأشخاص والموارد والأولويات لتحقيق نتائج ذات قيمة."],
      ["تنفيذ منضبط", "يقود التخطيط المدروس ووضوح المسؤوليات وثبات المعايير جميع مراحل العمل."],
      ["تفكير مترابط", "نتجاوز حدود المشاريع الفردية لبناء علاقات وقدرات تصنع قيمة مستدامة."]
    ],
    contactLabel: "لنمضِ قدماً",
    contactTitle: "هل لديك مشروع في ذهنك؟",
    contactText: "أخبرنا بما تسعى إلى تحقيقه. يسعد فريقنا بالتواصل معك.",
    email: "راسل فريقنا",
    footer: "رؤية مترابطة لعالم متجدد.",
    planned: "تطوير مستقبلي",
    logistics: "الخدمات اللوجستية",
    logisticsText: "تحريك البضائع والمعلومات والفرص من خلال حلول لوجستية موثوقة وعمليات منسقة.",
    construction: "الإنشاءات",
    constructionText: "دعم البيئة العمرانية من خلال تنفيذ منظم للمشاريع والتركيز على الجودة.",
    medical: "القطاع الطبي",
    medicalText: "مجال تطوير مستقبلي، يخضع لاستكمال التراخيص والشراكات والجاهزية التشغيلية اللازمة.",
    contracts: "العقود",
    contractsText: "التركيز على العلاقات التجارية المنظمة وتنسيق العقود والتنفيذ المسؤول."
  }
};

const divisions = [
  { key: "logistics", icon: Truck, number: "01", active: true },
  { key: "construction", icon: HardHat, number: "02", active: true },
  { key: "medical", icon: HeartPulse, number: "03", active: false },
  { key: "contracts", icon: FileText, number: "04", active: true }
] as const;

export function LandingPage() {
  const [lang, setLang] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const rtl = lang === "ar";
  const ids = ["about", "divisions", "approach", "contact"];
  const nav = t.nav;

  return (
    <div dir={rtl ? "rtl" : "ltr"} lang={lang} className="vn-site min-h-screen overflow-hidden bg-[#f7f6f0] text-[#102c22]">
      <header className="vn-nav sticky top-0 z-50 border-b border-[#d9d4c6]/70 bg-[#f7f6f0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a href="#top" className="flex items-center gap-3" aria-label="VIVANTIA NOVA home">
            <div className="vn-mark flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a15b]/40 bg-[#0a382a] text-[#d8b66e]">
              <img src={brandMark} alt="" className="h-9 w-9 object-contain" />
            </div>
            <span className="flex flex-col leading-none">
              <strong className="text-[15px] font-semibold tracking-[.19em] text-[#123a2b]">VIVANTIA</strong>
              <span className="mt-1 text-[10px] font-medium tracking-[.39em] text-[#a98749]">NOVA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
            {nav.map((label, i) => <a key={ids[i]} href={`#${ids[i]}`} className="text-[13px] font-medium text-[#53645a] transition hover:text-[#b18c4b]">{label}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(rtl ? "en" : "ar")} className="flex items-center gap-2 rounded-full border border-[#d8d2c4] px-3 py-2 text-xs font-semibold text-[#244334] hover:border-[#b18c4b]" aria-label="Switch language">
              <Globe2 size={15}/>{rtl ? "EN" : "العربية"}
            </button>
            <a href="#contact" className="hidden rounded-full bg-[#0a382a] px-5 py-3 text-xs font-semibold text-[#f8f5e9] shadow-lg shadow-[#0a382a]/10 transition hover:-translate-y-0.5 hover:bg-[#164c39] sm:inline-flex">{t.contact}</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-[#173c2d] lg:hidden" aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-[#e2ddcf] px-6 py-4 lg:hidden">{nav.map((label, i) => <a key={ids[i]} onClick={() => setMenuOpen(false)} href={`#${ids[i]}`} className="block py-3 text-sm text-[#244334]">{label}</a>)}</div>}
      </header>

      <main id="top">
        <section className="vn-hero relative isolate flex min-h-[690px] items-center overflow-hidden bg-[#082d22] text-[#f7f4e9] lg:min-h-[760px]">
          <div className="vn-hero-grid absolute inset-0 opacity-30" aria-hidden="true"/>
          <div className="vn-orb absolute -right-40 top-[-12rem] h-[620px] w-[620px] rounded-full border border-[#c7a15c]/20" aria-hidden="true"/>
          <div className="vn-orb absolute -right-16 top-[-6rem] h-[470px] w-[470px] rounded-full border border-[#c7a15c]/20" aria-hidden="true"/>
          <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-16 px-6 py-28 sm:px-10 lg:grid-cols-[1.1fr_.9fr] lg:px-16 lg:py-36">
            <div className="max-w-[760px]">
              <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.32em] text-[#d8b66e]"><span className="h-px w-10 bg-[#c6a15b]"/>{t.eyebrow}</div>
              <h1 className="whitespace-pre-line text-5xl font-medium leading-[1.12] tracking-[-.045em] sm:text-6xl lg:text-[76px]">{t.title.split("\n").map((line,i)=><span key={i} className="block">{i===1?<span className="vn-gold-text">{line}</span>:line}</span>)}</h1>
              <p className="mt-8 max-w-[590px] text-base leading-8 text-[#d0d9d0] sm:text-lg">{t.intro}</p>
              <div className="mt-11 flex flex-wrap gap-4">
                <a href="#divisions" className="group inline-flex items-center gap-3 rounded-full bg-[#d5b36c] px-7 py-4 text-sm font-semibold text-[#102d22] transition hover:-translate-y-1 hover:bg-[#e4c987]">{t.explore}<ArrowUpRight size={17} className={rtl?"rotate-[-90deg]":"transition group-hover:translate-x-1"}/></a>
                <a href="#about" className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 text-sm font-medium text-white transition hover:border-[#d5b36c] hover:text-[#e1c17b]">{t.scroll}</a>
              </div>
              <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-[.25em] text-[#a9b9ae]"><span className="h-px w-12 bg-[#c6a15b]/70"/>Saudi Arabia <span className="text-[#c6a15b]">/</span> Forward with purpose</div>
            </div>
            <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] items-center justify-center lg:flex">
              <div className="absolute inset-5 rounded-full border border-[#d5b36c]/25"/>
              <div className="absolute inset-14 rounded-full border border-[#d5b36c]/20"/>
              <div className="absolute inset-24 rounded-full border border-dashed border-[#d5b36c]/30"/>
              <div className="absolute h-[68%] w-[68%] rotate-45 rounded-[34%] border border-[#d5b36c]/30"/>
              <div className="relative flex h-52 w-52 rotate-45 items-center justify-center rounded-[2.5rem] border border-[#d5b36c]/50 bg-gradient-to-br from-[#174a38] to-[#09281e] shadow-[0_30px_100px_rgba(0,0,0,.28)]">
                <div className="-rotate-45 text-center"><img src={brandMark} alt="VIVANTIA NOVA emblem" className="mx-auto h-20 w-20 object-contain"/><div className="mt-4 text-[10px] tracking-[.34em] text-[#e6d5ae]">NEXUS / NOVA</div></div>
              </div>
              <span className="absolute right-0 top-16 text-[9px] tracking-[.25em] text-[#b8c5ba]">VISION / 01</span>
              <span className="absolute bottom-14 left-0 text-[9px] tracking-[.25em] text-[#b8c5ba]">CONNECTED BY DESIGN</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d5b36c]/50 to-transparent"/>
        </section>

        <section id="about" className="scroll-mt-24 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
          <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-28">
            <div><div className="vn-kicker">{t.aboutLabel}</div><div className="mt-5 h-px w-16 bg-[#c4a05b]"/></div>
            <div><h2 className="max-w-[760px] text-4xl font-medium leading-tight tracking-[-.035em] text-[#123a2b] sm:text-5xl">{t.aboutTitle}</h2><p className="mt-8 max-w-[740px] text-lg leading-9 text-[#68766b]">{t.aboutText}</p><div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#dcd7ca] pt-7 sm:grid-cols-3"><div><div className="text-2xl font-semibold text-[#b18c4b]">KSA</div><div className="mt-2 text-xs text-[#718075]">Rooted in the Kingdom</div></div><div><div className="text-2xl font-semibold text-[#b18c4b]">01</div><div className="mt-2 text-xs text-[#718075]">Connected vision</div></div><div className="col-span-2 sm:col-span-1"><div className="text-2xl font-semibold text-[#b18c4b]">∞</div><div className="mt-2 text-xs text-[#718075]">Possibilities ahead</div></div></div></div>
          </div>
        </section>

        <section id="divisions" className="scroll-mt-20 bg-[#eeede5] px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><div className="vn-kicker">{t.divisionsLabel}</div><h2 className="mt-5 max-w-[720px] text-4xl font-medium leading-tight tracking-[-.035em] text-[#123a2b] sm:text-5xl">{t.divisionsTitle}</h2></div><p className="max-w-sm text-base leading-7 text-[#6b786e]">{t.divisionsText}</p></div>
            <div className="mt-16 grid gap-4 md:grid-cols-2">
              {divisions.map(({key,icon:Icon,number,active})=><article key={key} className="group relative min-h-[280px] overflow-hidden rounded-[1.35rem] border border-[#d8d3c6] bg-[#f8f7f1] p-8 transition duration-500 hover:-translate-y-1 hover:border-[#b99a5d]/70 hover:shadow-xl hover:shadow-[#1b3a2b]/5 sm:p-10">
                <div className="flex items-start justify-between"><span className="text-xs tracking-[.22em] text-[#b18c4b]">{number}</span><div className="rounded-xl border border-[#d9d3c5] p-3 text-[#174332] transition group-hover:border-[#c8a55f] group-hover:bg-[#0b392a] group-hover:text-[#e0c27d]"><Icon size={23} strokeWidth={1.5}/></div></div>
                <h3 className="mt-9 text-2xl font-semibold text-[#163c2d]">{t[key]}</h3><p className="mt-4 max-w-[490px] text-sm leading-7 text-[#6c786f]">{t[`${key}Text` as keyof typeof t]}</p>
                {!active && <span className="mt-5 inline-flex rounded-full border border-[#c9a65f]/50 bg-[#f4eddd] px-3 py-1 text-[10px] font-semibold tracking-wide text-[#97783e]">{t.planned}</span>}
                <div className="absolute -bottom-14 -right-8 h-40 w-40 rounded-full border border-[#c6a15b]/15 transition duration-700 group-hover:scale-125"/>
              </article>)}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 bg-[#0b3024] px-6 py-28 text-[#f7f4e9] sm:px-10 lg:px-16 lg:py-36">
          <div className="mx-auto max-w-[1240px]"><div className="vn-kicker vn-kicker-dark">{t.approachLabel}</div><h2 className="mt-5 max-w-[700px] text-4xl font-medium tracking-[-.035em] sm:text-5xl">{t.approachTitle}</h2>
            <div className="mt-16 grid gap-10 md:grid-cols-3">{t.pillars.map(([title,desc],i)=><div key={title} className="border-t border-[#d5b36c]/40 pt-7"><div className="text-xs tracking-[.25em] text-[#d5b36c]">0{i+1}</div><h3 className="mt-7 text-xl font-semibold">{title}</h3><p className="mt-4 text-sm leading-8 text-[#c0cec3]">{desc}</p></div>)}</div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
          <div className="vn-contact relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-[#e9e5d9] px-8 py-16 sm:px-14 sm:py-20 lg:px-20">
            <div className="relative z-10 max-w-[720px]"><div className="vn-kicker">{t.contactLabel}</div><h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-.035em] text-[#123a2b] sm:text-6xl">{t.contactTitle}</h2><p className="mt-6 max-w-lg text-base leading-8 text-[#66746a]">{t.contactText}</p><a href="mailto:info@vivantianova.com" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#0a382a] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#174d39]">{t.email}<ArrowUpRight size={17}/></a></div>
            <div className="pointer-events-none absolute -right-20 -top-32 h-[430px] w-[430px] rounded-full border border-[#b99a5d]/30"/><div className="pointer-events-none absolute -right-4 -top-16 h-[300px] w-[300px] rounded-full border border-[#b99a5d]/30"/>
          </div>
        </section>
      </main>

      <footer className="bg-[#071f18] px-6 py-12 text-[#d9e0d7] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div><div className="text-sm font-semibold tracking-[.2em] text-white">VIVANTIA NOVA</div><p className="mt-3 text-sm text-[#9eafa2]">{t.footer}</p></div>
          <div className="flex flex-wrap gap-6 text-xs text-[#b7c5b9]">{nav.map((label,i)=><a key={ids[i]} href={`#${ids[i]}`} className="transition hover:text-[#d5b36c]">{label}</a>)}</div>
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-3 pt-7 text-[10px] tracking-wide text-[#83968a] sm:flex-row"><span>© {new Date().getFullYear()} VIVANTIA NOVA. All rights reserved.</span><span>Kingdom of Saudi Arabia</span></div>
      </footer>
    </div>
  );
}
