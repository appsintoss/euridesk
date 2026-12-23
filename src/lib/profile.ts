// Euri Desk 정보 확인 폼 (윤유리 변호사님 전용 링크 · /admin 에서 답변 확인)
export const PROFILE_URL = "https://fpczzpitlpjeqaldpdcq.supabase.co/functions/v1/euridesk-profile";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZwY3p6cGl0bHBqZXFhbGRwZGNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4OTQzNjksImV4cCI6MjExMjQ3MDM2OX0.DW-p7SiGBg877Kvf_Aj1wNL_s109d_UduLQzOT1k3tY";

const baseHeaders = {
  "Content-Type": "application/json",
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
};

// ---- 질문서 정의 (폼과 어드민 표시가 함께 사용) ----

export const PRACTICE_DEFS = [
  { id: "entry", title: "영국 진출 기업 법률", current: "법인·지점 선택, 설립 및 지배구조 관련 확인 항목" },
  { id: "tax", title: "영국 세무 / 국제조세", current: "세무 거주자, 주재원 및 한영 이중과세 관련 확인 항목" },
  { id: "property", title: "영국 부동산 법률·세무", current: "부동산 거래 구조, SDLT 및 VAT 관련 확인 항목" },
  { id: "crossborder", title: "한영 Cross-border 자문", current: "국경 간 투자·거래 및 전문가 협업 관련 확인 항목" },
] as const;

export const EXTRA_AREA_DEFS = [
  { id: "inheritance", label: "상속·증여" },
  { id: "ma", label: "기업 인수·세무 실사" },
  { id: "hmrc", label: "HMRC 조사·분쟁" },
  { id: "other", label: "기타" },
] as const;

export const STAT_DEFS = [
  "20년 이상 한국 기업·투자자 자문 경험",
  "한국어·영어 구사",
  "영국 법률·세무·회계 통합 자문",
] as const;

export const MEDIA_DEFS = [
  { name: "KOCHAM", relation: "강연" },
  { name: "Korea Weekly", relation: "칼럼" },
  { name: "Brabners", relation: "소속" },
] as const;

export const HERO_OPTIONS = [
  { value: "A", label: "A안", text: "한국과 영국을 잇는 법률·세무 파트너" },
  { value: "B", label: "B안", text: "영국 진출과 영국 세무, 한국어로 상담하세요" },
  { value: "C", label: "C안", text: "한국 기업의 영국 비즈니스를 법률·세무로 연결합니다" },
  { value: "keep", label: "현재 영어 문구를 메인으로 유지", text: "Connecting Korea and the UK. Enabling International Business." },
  { value: "custom", label: "직접 작성", text: "" },
] as const;

export const HERO_CTA_OPTIONS = [
  { value: "contact", label: "문의하기" },
  { value: "columns", label: "칼럼 보기" },
  { value: "youtube", label: "유튜브 채널" },
] as const;

export const SRA_DISPLAY_OPTIONS = [
  { value: "individual", label: "개인 번호만 표기", hint: "예: SRA ID 000000" },
  { value: "both", label: "개인 + 사무소 번호 표기", hint: "" },
  { value: "link", label: "표기하지 않고 Brabners 공식 프로필 링크로 대신", hint: "" },
  { value: "compliance", label: "Brabners 컴플라이언스 팀 확인 후 결정", hint: "" },
] as const;

export const LOGO_OPTIONS = [
  { value: "yes", label: "가능" },
  { value: "no", label: "불가" },
  { value: "check", label: "확인 필요" },
] as const;

export const CONSENT_OPTIONS = [
  { value: "given", label: "받음" },
  { value: "check", label: "확인 필요" },
] as const;

export const PAYER_OPTIONS = [
  { value: "self", label: "본인" },
  { value: "brabners", label: "Brabners" },
  { value: "other", label: "기타" },
] as const;

export const BRAND_OPTIONS = [
  { value: "yes", label: "가능" },
  { value: "no", label: "불가" },
  { value: "check", label: "확인 필요" },
] as const;

// ---- 데이터 형태 ----

export type ProfileArea = { name: string; scope: string; examples: string };
export type ProfileStat = { keep: boolean; text: string };
export type ProfileMedia = { name: string; relation: string; logo: string; link: string };

export type Profile = {
  sra: { id: string; officeId: string; display: string };
  title: { officialEn: string; ko: string; short: string; koreaDeskRole: string; team: string };
  areas: Record<string, ProfileArea>;
  extraAreas: { checked: string[]; other: string };
  stats: { fixed: ProfileStat[]; extras: string[] };
  media: ProfileMedia[];
  photos: { lecture: boolean; lectureCount: string; lectureConsent: string; profile: boolean; profileWhich: string };
  hero: { choice: string; custom: string; desc: string; cta: string };
  domain: { existing: string; wish1: string; wish2: string; wish3: string; payer: string; payerOther: string; brand: string };
  final: { publish: boolean; review: boolean; reviewer: string; notes: string; author: string };
};

export function emptyProfile(): Profile {
  return {
    sra: { id: "", officeId: "", display: "" },
    title: { officialEn: "", ko: "", short: "", koreaDeskRole: "", team: "" },
    areas: Object.fromEntries(PRACTICE_DEFS.map((d) => [d.id, { name: "", scope: "", examples: "" }])),
    extraAreas: { checked: [], other: "" },
    stats: { fixed: STAT_DEFS.map(() => ({ keep: false, text: "" })), extras: ["", ""] },
    media: [
      ...MEDIA_DEFS.map((m) => ({ name: m.name, relation: m.relation, logo: "", link: "" })),
      { name: "", relation: "", logo: "", link: "" },
      { name: "", relation: "", logo: "", link: "" },
    ],
    photos: { lecture: false, lectureCount: "", lectureConsent: "", profile: false, profileWhich: "" },
    hero: { choice: "", custom: "", desc: "", cta: "" },
    domain: { existing: "", wish1: "", wish2: "", wish3: "", payer: "", payerOther: "", brand: "" },
    final: { publish: false, review: false, reviewer: "", notes: "", author: "" },
  };
}

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);
const bool = (v: unknown) => v === true;
const strList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

// 저장된 JSON 이 오래되거나 일부만 있어도 폼이 깨지지 않게 기본값 위에 덮어쓴다.
export function normalizeProfile(raw: unknown): Profile {
  const base = emptyProfile();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
  const r = raw as Record<string, unknown>;
  const obj = <T extends object = Record<string, unknown>>(v: unknown): Partial<T> =>
    v && typeof v === "object" && !Array.isArray(v) ? (v as Partial<T>) : {};

  const sra = obj<Profile["sra"]>(r["sra"]);
  base.sra = { id: str(sra.id), officeId: str(sra.officeId), display: str(sra.display) };

  const t = obj<Profile["title"]>(r["title"]);
  base.title = {
    officialEn: str(t.officialEn),
    ko: str(t.ko),
    short: str(t.short),
    koreaDeskRole: str(t.koreaDeskRole),
    team: str(t.team),
  };

  const areas = obj<Record<string, unknown>>(r["areas"]);
  for (const d of PRACTICE_DEFS) {
    const a = obj<ProfileArea>(areas[d.id]);
    base.areas[d.id] = { name: str(a.name), scope: str(a.scope), examples: str(a.examples) };
  }

  const extra = obj<Profile["extraAreas"]>(r["extraAreas"]);
  base.extraAreas = { checked: strList(extra.checked), other: str(extra.other) };

  const stats = obj<{ fixed: unknown; extras: unknown }>(r["stats"]);
  const fixedRaw: unknown[] = Array.isArray(stats.fixed) ? stats.fixed : [];
  base.stats.fixed = STAT_DEFS.map((_, i) => {
    const f = obj<ProfileStat>(fixedRaw[i]);
    return { keep: bool(f.keep), text: str(f.text) };
  });
  const extras = strList(stats.extras);
  base.stats.extras = extras.length ? extras : base.stats.extras;

  const mediaRaw: unknown[] = Array.isArray(r["media"]) ? (r["media"] as unknown[]) : [];
  base.media = mediaRaw.length
    ? mediaRaw.map((m) => {
        const x = obj<ProfileMedia>(m);
        return { name: str(x.name), relation: str(x.relation), logo: str(x.logo), link: str(x.link) };
      })
    : base.media;

  const p = obj<Profile["photos"]>(r["photos"]);
  base.photos = {
    lecture: bool(p.lecture),
    lectureCount: str(p.lectureCount),
    lectureConsent: str(p.lectureConsent),
    profile: bool(p.profile),
    profileWhich: str(p.profileWhich),
  };

  const h = obj<Profile["hero"]>(r["hero"]);
  base.hero = { choice: str(h.choice), custom: str(h.custom), desc: str(h.desc), cta: str(h.cta) };

  const dm = obj<Profile["domain"]>(r["domain"]);
  base.domain = {
    existing: str(dm.existing),
    wish1: str(dm.wish1),
    wish2: str(dm.wish2),
    wish3: str(dm.wish3),
    payer: str(dm.payer),
    payerOther: str(dm.payerOther),
    brand: str(dm.brand),
  };

  const f = obj<Profile["final"]>(r["final"]);
  base.final = {
    publish: bool(f.publish),
    review: bool(f.review),
    reviewer: str(f.reviewer),
    notes: str(f.notes),
    author: str(f.author),
  };

  return base;
}

// ---- API ----

export type ProfileFetch = { data: unknown; updated_at: string | null };

export async function profileGet(k: string): Promise<ProfileFetch> {
  const res = await fetch(PROFILE_URL, {
    method: "POST",
    headers: baseHeaders,
    body: JSON.stringify({ action: "get", k }),
  });
  if (res.status === 403) throw new Error("forbidden");
  if (!res.ok) throw new Error("get_failed");
  const body = (await res.json()) as { ok?: boolean; data?: unknown; updated_at?: string | null };
  if (!body.ok) throw new Error("get_failed");
  return { data: body.data ?? null, updated_at: body.updated_at ?? null };
}

export async function profileSave(k: string, data: Profile): Promise<string> {
  const res = await fetch(PROFILE_URL, {
    method: "POST",
    headers: baseHeaders,
    body: JSON.stringify({ action: "save", k, data }),
  });
  if (res.status === 403) throw new Error("forbidden");
  if (!res.ok) throw new Error("save_failed");
  const body = (await res.json()) as { ok?: boolean; saved_at?: string };
  if (!body.ok || !body.saved_at) throw new Error("save_failed");
  return body.saved_at;
}

export async function profileAdminGet(token: string): Promise<ProfileFetch> {
  const res = await fetch(PROFILE_URL, {
    method: "POST",
    headers: { ...baseHeaders, "x-admin-token": token },
    body: JSON.stringify({ action: "admin_get" }),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error("profile_get_failed");
  const body = (await res.json()) as { ok?: boolean; data?: unknown; updated_at?: string | null };
  if (!body.ok) throw new Error("profile_get_failed");
  return { data: body.data ?? null, updated_at: body.updated_at ?? null };
}

// ---- 어드민 표시용 정리 ----

const labelOf = (options: readonly { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? "";

export type ProfileSection = { title: string; rows: [string, string][] };

export function formatProfileSections(raw: unknown): ProfileSection[] {
  const p = normalizeProfile(raw);
  const dash = (v: string) => (v.trim() ? v.trim() : "—");

  const sraRows: [string, string][] = [
    ["SRA 개인 등록 번호", dash(p.sra.id)],
    ["사무소 SRA 등록 번호", dash(p.sra.officeId)],
    ["사이트 표기 방식", dash(labelOf(SRA_DISPLAY_OPTIONS, p.sra.display))],
  ];

  const titleRows: [string, string][] = [
    ["영문 공식 직함", dash(p.title.officialEn)],
    ["한글 직함", dash(p.title.ko)],
    ["짧은 표기 (헤더용)", dash(p.title.short)],
    ["Korea Desk 내 역할", dash(p.title.koreaDeskRole)],
    ["소속 팀", dash(p.title.team)],
  ];

  const areaRows: [string, string][] = [];
  for (const d of PRACTICE_DEFS) {
    const a = p.areas[d.id] ?? { name: "", scope: "", examples: "" };
    areaRows.push([`${d.title} · 분야명 수정`, dash(a.name)]);
    areaRows.push([`${d.title} · 업무 범위`, dash(a.scope)]);
    areaRows.push([`${d.title} · 대표 업무 예시`, dash(a.examples)]);
  }
  const extraLabels = EXTRA_AREA_DEFS.filter((d) => d.id !== "other" && p.extraAreas.checked.includes(d.id)).map((d) => d.label);
  const extraOther = p.extraAreas.checked.includes("other") ? p.extraAreas.other.trim() : "";
  areaRows.push(["추가할 분야", dash([...extraLabels, extraOther].filter(Boolean).join(", "))]);

  const statRows: [string, string][] = STAT_DEFS.map((label, i) => {
    const s = p.stats.fixed[i] ?? { keep: false, text: "" };
    const parts: string[] = [];
    if (s.keep) parts.push("그대로 사용");
    if (s.text.trim()) parts.push(`수정: ${s.text.trim()}`);
    return [`숫자 · ${label}`, dash(parts.join(" / "))];
  });
  p.stats.extras.forEach((e, i) => {
    if (e.trim()) statRows.push([`추가 숫자 ${i + 1}`, e.trim()]);
  });

  const mediaRows: [string, string][] = p.media
    .filter((m) => m.name.trim() || m.relation.trim() || m.logo || m.link.trim())
    .map((m) => {
      const parts = [`관계: ${dash(m.relation)}`, `로고: ${dash(labelOf(LOGO_OPTIONS, m.logo))}`];
      if (m.link.trim()) parts.push(`링크: ${m.link.trim()}`);
      return [`기관·매체 · ${dash(m.name)}`, parts.join(" · ")];
    });

  const photoRows: [string, string][] = [
    [
      "강연 사진 제공 가능",
      p.photos.lecture
        ? `예${p.photos.lectureCount.trim() ? ` (${p.photos.lectureCount.trim()}장)` : ""} · 사진 속 다른 분 동의: ${dash(labelOf(CONSENT_OPTIONS, p.photos.lectureConsent))}`
        : "—",
    ],
    ["프로필 사진 사용 가능", p.photos.profile ? `예${p.photos.profileWhich.trim() ? ` (${p.photos.profileWhich.trim()})` : ""}` : "—"],
  ];

  const heroChoice = HERO_OPTIONS.find((o) => o.value === p.hero.choice);
  const heroChoiceText = heroChoice ? `${heroChoice.label}${heroChoice.value === "custom" ? (p.hero.custom.trim() ? `: ${p.hero.custom.trim()}` : "") : heroChoice.text ? ` — ${heroChoice.text}` : ""}` : "";
  const heroRows: [string, string][] = [
    ["큰 제목 선택", dash(heroChoiceText)],
    ["설명 문장", dash(p.hero.desc)],
    ["대표 버튼", dash(labelOf(HERO_CTA_OPTIONS, p.hero.cta))],
  ];

  const wish = [p.domain.wish1, p.domain.wish2, p.domain.wish3].map((w) => w.trim());
  const domainRows: [string, string][] = [
    ["이미 가진 도메인", dash(p.domain.existing)],
    ["원하는 주소 1순위", dash(wish[0] ?? "")],
    ["원하는 주소 2순위", dash(wish[1] ?? "")],
    ["원하는 주소 3순위", dash(wish[2] ?? "")],
    [
      "도메인 비용 부담 / 관리 주체",
      dash(labelOf(PAYER_OPTIONS, p.domain.payer) + (p.domain.payer === "other" && p.domain.payerOther.trim() ? `: ${p.domain.payerOther.trim()}` : "")),
    ],
    ["Brabners 브랜드명 도메인", dash(labelOf(BRAND_OPTIONS, p.domain.brand))],
  ];

  const finalRows: [string, string][] = [
    ["사이트 공개 동의", p.final.publish ? "체크함" : "체크 안 함"],
    ["Brabners 내부 검토 필요", p.final.review ? `예${p.final.reviewer.trim() ? ` · 담당자: ${p.final.reviewer.trim()}` : ""}` : "아니오"],
    ["그 밖에 전하실 말씀", dash(p.final.notes)],
    ["작성자 이름", dash(p.final.author)],
  ];

  return [
    { title: "1. SRA 등록 정보", rows: sraRows },
    { title: "2. 공식 직함", rows: titleRows },
    { title: "3. 전문 분야 업무 범위", rows: areaRows },
    { title: "4. 신뢰 섹션 · 숫자·기관·매체·사진", rows: [...statRows, ...mediaRows, ...photoRows] },
    { title: "5. 히어로 메인 카피", rows: heroRows },
    { title: "6. 개인 도메인", rows: domainRows },
    { title: "7. 마지막 확인", rows: finalRows },
  ];
}

export function fmtSavedAt(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
