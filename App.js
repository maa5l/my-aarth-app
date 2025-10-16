import React, { useMemo, useState, useEffect } from "react";

// Tailwind assumptions:
// - Tailwind CSS is configured in the project.
// - The app root wraps this component. No external UI libs required.
// - This is a single-file starter you can drop into a fresh Vite/CRA app.

// --------------------------------------
// i18n strings (EN / AR)
// --------------------------------------
const STRINGS = {
  en: {
    langName: "English",
    toggleLabel: "العربية",
    rtl: false,
    metaTitle: "AARTH — Real Estate JV Platform for Landowners & Investors (KSA & GCC)",
    heroH1: "Turn idle land into investable projects.",
    heroSub:
      "Match with qualified investors and trusted contractors. Agreements, milestones, and payouts—all in one place.",
    ctaOwner: "I’m a Land Owner",
    ctaInvestor: "I’m an Investor",
    ctaContractor: "I’m a Contractor / Developer",
    trust: "Built for Saudi & GCC • Secure & compliant by design",
    howTitle: "How it works",
    how1T: "List or Join",
    how1D:
      "Landowners list land; investors pick opportunities (SAR 100K–100M+); contractors bid on scope.",
    how2T: "Structure & Execute",
    how2D:
      "AARTH generates agreements, runs bids, tracks milestones, and invoices per stage.",
    how3T: "Exit or Lease",
    how3D:
      "Sell completed asset (lump sum) or lease (recurring income). Payouts tracked in dashboard.",
    personasTitle: "Who you are",
    ownerTitle: "Land Owners",
    ownerB1: "Contribute land as equity; keep upside",
    ownerB2: "Hand-off execution; no daily hassle",
    ownerB3: "Transparent milestones & payouts",
    ownerCTA: "Create Landowner Account",
    investorTitle: "Investors",
    investorB1: "Curated land-backed deals (SAR 100K–100M+)",
    investorB2: "Milestone-based funding & governance",
    investorB3: "Exit (sale) or income (lease) options",
    investorCTA: "Create Investor Account",
    contractorTitle: "Contractors & Developers",
    contractorB1: "Qualified tenders; clear scopes",
    contractorB2: "Prompt milestone invoices",
    contractorB3: "Grow pipeline with verified owners",
    contractorCTA: "Join as Contractor/Developer",
    credibility: "Designed for Saudi • Preparing for CMA fund licensing • Bank-grade security",
    useCaseTitle: "Example: 50/50 Land JV",
    useCaseBody:
      "Land valued at SAR 1,000,000 matched with investor capital SAR 1,000,000 → 50/50. Funded by milestones, contractor selected on AARTH, exit by sale or lease.",
    securityTitle: "Security & Compliance",
    sec1: "No custody at MVP: investor retains funds; milestone invoices only",
    sec2: "Optional post-dated check as guarantee",
    sec3: "Encrypted docs & e-signing",
    sec4: "Audit trail on every milestone",
    faqTitle: "FAQ",
    faq1Q: "What’s the minimum investment?",
    faq1A: "SAR 100,000.",
    faq2Q: "Do I lose land ownership?",
    faq2A:
      "Land is equity-in-kind under contract. Terms are visible before signing and governed on-platform.",
    faq3Q: "How are contractors paid?",
    faq3A: "By milestones with invoices issued inside AARTH.",
    faq4Q: "Do you hold my money?",
    faq4A: "No, not at MVP. We invoice per stage and integrate partner banks.",
    faq5Q: "What returns can I expect?",
    faq5A: "Depends on project; simulator is available in the dashboard.",
    faq6Q: "Will you become a licensed fund?",
    faq6A: "Yes—CMA licensing is part of the roadmap.",
    footerLoc: "Riyadh, Saudi Arabia",
    footerTerms: "Terms",
    footerPrivacy: "Privacy",
    footerContact: "Contact",
    footerEmail: "support@aarth.example",

    // Auth modal
    authTitle: (role) => `Create ${role} account`,
    roleOwner: "Landowner",
    roleInvestor: "Investor",
    roleContractor: "Contractor/Developer",
    fullName: "Full name",
    emailOrPhone: "Email or phone",
    password: "Password",
    city: "City",
    landType: "Land type",
    landTypeOptions: ["Raw land", "Distressed/underdeveloped", "Renovation"],
    approxSize: "Approximate size",
    sizeOptions: ["< 1,000 m²", "1,000–5,000 m²", "> 5,000 m²"],
    ticketBand: "Ticket band",
    ticketOptions: [
      "SAR 100k–500k",
      "SAR 500k–5m",
      "SAR 5m–100m+",
    ],
    preference: "Preference",
    prefOptions: ["Sale", "Lease", "Both"],
    contractorCategory: "Category",
    contractorOptions: ["General Contractor", "Developer", "MEP", "Structural"],
    crId: "CR/Commercial ID (optional)",
    agree: "By continuing, you agree to our",
    createAccount: "Create Account",
  },
  ar: {
    langName: "العربية",
    toggleLabel: "English",
    rtl: true,
    metaTitle: "آرث — منصة هيكلة صفقات العقار لملّاك الأراضي والمستثمرين (السعودية والخليج)",
    heroH1: "حوّل الأرض غير المستغلة إلى مشاريع استثمارية.",
    heroSub:
      "نوفّر مطابقة بين ملاك الأراضي والمستثمرين والمقاولين الموثوقين، مع إدارة الاتفاقيات والمراحل والمدفوعات في منصة واحدة.",
    ctaOwner: "أنا مالك أرض",
    ctaInvestor: "أنا مستثمر",
    ctaContractor: "أنا مقاول / مطوّر",
    trust: "مصمّمة للسعودية والخليج • آمنة ومتوافقة",
    howTitle: "كيف تعمل المنصة",
    how1T: "سجّل أو انضم",
    how1D:
      "يسجّل المالك أرضه، يختار المستثمر الفرص (100 ألف–100 مليون+ ريال)، ويقدّم المقاول عروضه.",
    how2T: "هيكلة وتنفيذ",
    how2D:
      "تنشئ آرث الاتفاقيات وتدير المناقصات وتتابع المراحل والفواتير.",
    how3T: "بيع أو تأجير",
    how3D:
      "بيع الأصل بعد الإنجاز أو تشغيله للتأجير مع توزيعات دورية عبر لوحة التحكم.",
    personasTitle: "من أنت",
    ownerTitle: "ملّاك الأراضي",
    ownerB1: "تقديم الأرض كحصّة مع الحفاظ على العائد",
    ownerB2: "إدارة تنفيذ كاملة دون عناء يومي",
    ownerB3: "شفافية في المراحل والتوزيعات",
    ownerCTA: "إنشاء حساب مالك أرض",
    investorTitle: "المستثمرون",
    investorB1: "صفقات مضمونة بالأرض (100 ألف–100 مليون+ ريال)",
    investorB2: "تمويل مرحلي بحوكمة واضحة",
    investorB3: "خيار البيع أو التأجير",
    investorCTA: "إنشاء حساب مستثمر",
    contractorTitle: "المقاولون والمطورون",
    contractorB1: "مناقصات مؤهّلة وبنود واضحة",
    contractorB2: "فواتير مرحلية سريعة",
    contractorB3: "تنمية خطّ الأعمال مع ملاك موثّقين",
    contractorCTA: "انضم كمقاول/مطوّر",
    credibility: "مصمّمة للسعودية • تحضير لترخيص هيئة السوق المالية • أمان بمستوى المصارف",
    useCaseTitle: "مثال: شراكة 50/50",
    useCaseBody:
      "أرض بقيمة 1,000,000 ريال تقابلها مساهمة مستثمرين 1,000,000 ريال → 50/50. تمويل مرحلي، اختيار المقاول عبر آرث، والخروج بالبيع أو التأجير.",
    securityTitle: "الأمن والامتثال",
    sec1: "لا نحفظ الأموال في مرحلة MVP: يحتفظ المستثمر برأس المال؛ فواتير مرحلية فقط",
    sec2: "شيك مؤجّل اختياري كضمان",
    sec3: "مستندات مشفّرة وتوقيع إلكتروني",
    sec4: "سجل تدقيق لكل مرحلة",
    faqTitle: "الأسئلة الشائعة",
    faq1Q: "ما الحد الأدنى للاستثمار؟",
    faq1A: "100,000 ريال.",
    faq2Q: "هل أفقد ملكية الأرض؟",
    faq2A:
      "الأرض حصّة عينية بموجب عقد. الشروط واضحة قبل التوقيع ومحكومة داخل المنصة.",
    faq3Q: "كيف تُدفع مستحقات المقاول؟",
    faq3A: "وفق المراحل مع فواتير داخل آرث.",
    faq4Q: "هل تحتفظون بأموالي؟",
    faq4A: "لا، في مرحلة MVP. تتم الفوترة حسب الإنجاز مع تكامل بنكي.",
    faq5Q: "ما العائد المتوقع؟",
    faq5A: "يعتمد على المشروع؛ هناك محاكٍ للعائد في اللوحة.",
    faq6Q: "هل ستصبحون مدير صندوق مرخّص؟",
    faq6A: "نعم، ترخيص هيئة السوق ضمن خارطة الطريق.",
    footerLoc: "الرياض، المملكة العربية السعودية",
    footerTerms: "الشروط",
    footerPrivacy: "الخصوصية",
    footerContact: "تواصل",
    footerEmail: "support@aarth.example",

    authTitle: (role) => `إنشاء حساب ${role}`,
    roleOwner: "مالك أرض",
    roleInvestor: "مستثمر",
    roleContractor: "مقاول/مطوّر",
    fullName: "الاسم الكامل",
    emailOrPhone: "البريد الإلكتروني أو الهاتف",
    password: "كلمة المرور",
    city: "المدينة",
    landType: "نوع الأرض",
    landTypeOptions: ["أرض خام", "متعثرة/غير مكتملة", "تجديد/ترميم"],
    approxSize: "المساحة التقريبية",
    sizeOptions: ["أقل من 1,000 م²", "1,000–5,000 م²", "> 5,000 م²"],
    ticketBand: "شريحة التذكرة الاستثمارية",
    ticketOptions: ["100k–500k ريال", "500k–5m ريال", "5m–100m+ ريال"],
    preference: "التفضيل",
    prefOptions: ["بيع", "تأجير", "كلاهما"],
    contractorCategory: "التخصص",
    contractorOptions: ["مقاول عام", "مطوّر", "كهرباء وميكانيكا", "إنشائي"],
    crId: "سجل تجاري (اختياري)",
    agree: "بالمتابعة فإنك توافق على",
    createAccount: "إنشاء الحساب",
  },
};

// Utility to join class names
const cx = (...c) => c.filter(Boolean).join(" ");

// --------------------------------------
// Modal component
// --------------------------------------
function Modal({ open, onClose, children, dir }) {
  if (!open) return null;
  return (
    <div
      className={cx(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
        dir === "rtl" && "[direction:rtl]"
      )}
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className={cx("flex", dir === "rtl" ? "justify-start" : "justify-end")}> 
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

// --------------------------------------
// Auth form per role (step-1 only)
// --------------------------------------
function AuthForm({ lang, role, onSubmit }) {
  const t = STRINGS[lang];
  const [form, setForm] = useState({
    name: "",
    contact: "",
    password: "",
    city: "",
    landType: t.landTypeOptions?.[0] || "",
    size: t.sizeOptions?.[0] || "",
    ticket: t.ticketOptions?.[0] || "",
    pref: t.prefOptions?.[2] || "",
    contractorCategory: t.contractorOptions?.[0] || "",
    crId: "",
  });

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const roleLabel =
    role === "landowner"
      ? t.roleOwner
      : role === "investor"
      ? t.roleInvestor
      : t.roleContractor;

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(form);
      }}
    >
      <h3 className="text-2xl font-semibold tracking-tight">
        {t.authTitle(roleLabel)}
      </h3>

      {/* Common fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-slate-600">{t.fullName}</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-0 focus:border-slate-400"
            value={form.name}
            onChange={handle("name")}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-600">{t.emailOrPhone}</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-0 focus:border-slate-400"
            value={form.contact}
            onChange={handle("contact")}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-600">{t.password}</span>
          <input
            type="password"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-0 focus:border-slate-400"
            value={form.password}
            onChange={handle("password")}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-600">{t.city}</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none ring-0 focus:border-slate-400"
            value={form.city}
            onChange={handle("city")}
          />
        </label>
      </div>

      {/* Role-specific quick fields (progressive profiling later) */}
      {role === "landowner" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.landType}</span>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.landType}
              onChange={handle("landType")}
            >
              {t.landTypeOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.approxSize}</span>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.size}
              onChange={handle("size")}
            >
              {t.sizeOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <div className="hidden sm:block" />
        </div>
      )}

      {role === "investor" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.ticketBand}</span>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.ticket}
              onChange={handle("ticket")}
            >
              {t.ticketOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.preference}</span>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.pref}
              onChange={handle("pref")}
            >
              {t.prefOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <div className="hidden sm:block" />
        </div>
      )}

      {role === "contractor" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.contractorCategory}</span>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.contractorCategory}
              onChange={handle("contractorCategory")}
            >
              {t.contractorOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-600">{t.crId}</span>
            <input
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
              value={form.crId}
              onChange={handle("crId")}
            />
          </label>
          <div className="hidden sm:block" />
        </div>
      )}

      <p className="text-xs text-slate-500">
        {t.agree} {" "}
        <a href="#" className="underline">Terms</a> & {" "}
        <a href="#" className="underline">Privacy</a>.
      </p>

      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-white shadow hover:bg-emerald-700"
      >
        {t.createAccount}
      </button>
    </form>
  );
}

// --------------------------------------
// Main Landing Component
// --------------------------------------
export default function AarthLanding() {
  const [lang, setLang] = useState(/** @type {keyof typeof STRINGS} */ ("en"));
  const [roleModal, setRoleModal] = useState(null); // "landowner" | "investor" | "contractor" | null

  // Update document dir & title
  const dir = STRINGS[lang].rtl ? "rtl" : "ltr";
  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.title = STRINGS[lang].metaTitle;
  }, [lang]);

  const t = STRINGS[lang];

  const openModal = (role) => setRoleModal(role);
  const closeModal = () => setRoleModal(null);

  const onSubmit = (data) => {
    // For MVP: just log. Replace with API call later.
    console.log("Submitted:", roleModal, data);
    closeModal();
    alert("Thanks! Your account has been created (sample).\nCheck console for payload.");
  };

  return (
    <main className={cx("min-h-screen bg-white text-slate-900", dir === "rtl" && "[direction:rtl]")}> 
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-emerald-600" />
          <span className="text-lg font-semibold tracking-tight">AARTH</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
            aria-label="Toggle language"
          >
            {t.toggleLabel}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:py-14">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              {t.heroH1}
            </h1>
            <p className="mt-4 text-lg text-slate-600">{t.heroSub}</p>

            <div className={cx("mt-6 flex flex-col gap-3 sm:flex-row", dir === "rtl" && "sm:flex-row-reverse")}> 
              <button
                className="rounded-2xl bg-emerald-600 px-4 py-3 text-white shadow hover:bg-emerald-700"
                onClick={() => openModal("landowner")}
              >
                {t.ctaOwner}
              </button>
              <button
                className="rounded-2xl border border-slate-200 px-4 py-3 hover:bg-slate-50"
                onClick={() => openModal("investor")}
              >
                {t.ctaInvestor}
              </button>
              <button
                className="rounded-2xl border border-slate-200 px-4 py-3 hover:bg-slate-50"
                onClick={() => openModal("contractor")}
              >
                {t.ctaContractor}
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-500">{t.trust}</p>
          </div>

          <div className="relative h-64 rounded-3xl bg-gradient-to-br from-emerald-50 to-slate-50 shadow-inner sm:h-80">
            {/* Placeholder visual (replace with map or illustration) */}
            <div className="absolute inset-6 rounded-2xl border border-dashed border-emerald-200" />
            <div className="absolute right-6 top-6 rounded-xl bg-white/80 px-3 py-2 text-sm shadow">Riyadh Parcels</div>
            <div className="absolute bottom-6 left-6 rounded-xl bg-white/80 px-3 py-2 text-sm shadow">Zones 10% / 7.5% / 5% / 2.5%</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-semibold">{t.howTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Card title={t.how1T} desc={t.how1D} />
          <Card title={t.how2T} desc={t.how2D} />
          <Card title={t.how3T} desc={t.how3D} />
        </div>
      </section>

      {/* Personas */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-semibold">{t.personasTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <PersonaCard
            title={t.ownerTitle}
            bullets={[t.ownerB1, t.ownerB2, t.ownerB3]}
            cta={t.ownerCTA}
            onClick={() => openModal("landowner")}
          />
          <PersonaCard
            title={t.investorTitle}
            bullets={[t.investorB1, t.investorB2, t.investorB3]}
            cta={t.investorCTA}
            onClick={() => openModal("investor")}
          />
          <PersonaCard
            title={t.contractorTitle}
            bullets={[t.contractorB1, t.contractorB2, t.contractorB3]}
            cta={t.contractorCTA}
            onClick={() => openModal("contractor")}
          />
        </div>
      </section>

      {/* Credibility Row */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700">
          {t.credibility}
        </div>
      </section>

      {/* Use Case */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-semibold">{t.useCaseTitle}</h2>
        <p className="mt-3 max-w-3xl text-slate-600">{t.useCaseBody}</p>
        <div className="mt-4 grid max-w-3xl grid-cols-2 gap-2 text-sm text-slate-500 sm:grid-cols-4">
          <Badge>Landowner</Badge>
          <Badge>Investors (2–5)</Badge>
          <Badge>AARTH (Agreements/Bids)</Badge>
          <Badge>Build → Sell/Lease → Payouts</Badge>
        </div>
      </section>

      {/* Security */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-semibold">{t.securityTitle}</h2>
        <ul className="mt-3 grid list-disc gap-2 pl-5 text-slate-600 sm:grid-cols-2">
          <li>{t.sec1}</li>
          <li>{t.sec2}</li>
          <li>{t.sec3}</li>
          <li>{t.sec4}</li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-semibold">{t.faqTitle}</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Faq q={t.faq1Q} a={t.faq1A} />
          <Faq q={t.faq2Q} a={t.faq2A} />
          <Faq q={t.faq3Q} a={t.faq3A} />
          <Faq q={t.faq4Q} a={t.faq4A} />
          <Faq q={t.faq5Q} a={t.faq5A} />
          <Faq q={t.faq6Q} a={t.faq6A} />
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-slate-500">
        <div className={cx("flex flex-col items-start justify-between gap-3 sm:flex-row", dir === "rtl" && "sm:flex-row-reverse")}> 
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-600" />
            <span>AARTH</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">{t.footerTerms}</a>
            <a href="#" className="hover:underline">{t.footerPrivacy}</a>
            <a href="mailto:support@aarth.example" className="hover:underline">{t.footerContact}</a>
          </div>
        </div>
        <div className="mt-2">{t.footerLoc} • {t.footerEmail}</div>
      </footer>

      {/* Registration Modals */}
      <Modal open={!!roleModal} onClose={closeModal} dir={dir}>
        <AuthForm lang={lang} role={roleModal} onSubmit={onSubmit} />
      </Modal>
    </main>
  );
}

function Card({ title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-slate-600">{desc}</p>
    </div>
  );
}

function PersonaCard({ title, bullets, cta, onClick }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div>
        <div className="text-lg font-semibold">{title}</div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <button
          onClick={onClick}
          className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-white shadow hover:bg-emerald-700"
        >
          {cta}
        </button>
      </div>
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
      {children}
    </span>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-slate-200 p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <span className="font-medium">{q}</span>
        <span className="ml-2 text-slate-400">{open ? "−" : "+"}</span>
      </button>
      {open && <p className="mt-2 text-slate-600">{a}</p>}
    </div>
  );
}
