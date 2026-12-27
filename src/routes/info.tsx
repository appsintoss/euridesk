import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Mail } from "lucide-react";
import { Wrap, btn, btnGhost, field } from "@/components/site";
import { DB_MAINTENANCE_MODE, DIRECT_CONTACT } from "@/lib/content";
import {
  BRAND_OPTIONS,
  CONSENT_OPTIONS,
  EXTRA_AREA_DEFS,
  HERO_CTA_OPTIONS,
  HERO_OPTIONS,
  LOGO_OPTIONS,
  PAYER_OPTIONS,
  PRACTICE_DEFS,
  SRA_DISPLAY_OPTIONS,
  STAT_DEFS,
  fmtSavedAt,
  normalizeProfile,
  profileGet,
  profileSave,
  type Profile,
  type ProfileArea,
  type ProfileMedia,
} from "@/lib/profile";

export const Route = createFileRoute("/info")({
  head: () => ({
    meta: [
      { title: "정보 확인 | Euri Desk" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { k?: string | undefined } => ({
    k: typeof search["k"] === "string" && search["k"] ? search["k"] : undefined,
  }),
  component: InfoPage,
});

const lbl = "block text-sm font-medium";

function TextInput({
  id,
  labelText,
  value,
  onChange,
  placeholder,
  hint,
  maxLength = 200,
  type = "text",
  autoComplete,
}: {
  id: string;
  labelText: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  maxLength?: number;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className={lbl} htmlFor={id}>
        {labelText}
      </label>
      <input
        id={id}
        type={type}
        className={field}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete ?? "off"}
      />
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function TextArea({
  id,
  labelText,
  value,
  onChange,
  placeholder,
  hint,
  rows = 3,
  maxLength = 1000,
}: {
  id: string;
  labelText: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <div>
      <label className={lbl} htmlFor={id}>
        {labelText}
      </label>
      <textarea
        id={id}
        className={`${field} min-h-20`}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
      />
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function RadioGroup({
  name,
  legend,
  value,
  onChange,
  options,
}: {
  name: string;
  legend: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string; hint?: string; text?: string }[];
}) {
  return (
    <fieldset>
      <legend className={lbl}>{legend}</legend>
      <div className="mt-2 grid gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer items-start gap-3 rounded-xl border bg-background px-3 py-2.5 text-[15px] leading-snug has-[:checked]:border-primary has-[:checked]:bg-soft"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-1 size-4 shrink-0 accent-[var(--navy-700)]"
            />
            <span className="min-w-0">
              <span className="font-medium">{o.label}</span>
              {o.text && <span className="block">{o.text}</span>}
              {o.hint && <span className="block text-xs text-muted-foreground">{o.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="mt-1.5 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          선택 해제
        </button>
      )}
    </fieldset>
  );
}

function Check({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-xl border bg-background px-3 py-2.5 text-[15px] leading-snug has-[:checked]:border-primary has-[:checked]:bg-soft"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-4 shrink-0 accent-[var(--navy-700)]"
      />
      <span className="min-w-0">{children}</span>
    </label>
  );
}

function SectionCard({ no, title, lead, children }: { no: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className="card mb-4 p-5 md:p-6">
      <p className="eyebrow mb-1">{no}</p>
      <h2 className="text-xl font-bold">{title}</h2>
      {lead && <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{lead}</div>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

type Phase = "loading" | "invalid" | "ready" | "error";

function InfoPage() {
  // 2026-12-27 임시: 서버 점검 중에는 정보 확인 양식을 닫고 안내 카드만 보여준다(DB 호출 없음).
  // content.ts의 DB_MAINTENANCE_MODE를 false로 바꾸면 아래 InfoPageInner가 그대로 살아난다.
  if (DB_MAINTENANCE_MODE) {
    return (
      <Wrap narrow>
        <div className="py-14 md:py-20">
          <div className="card contact-direct p-7 md:p-10">
            <p className="eyebrow mb-2">Euri Desk · 정보 확인</p>
            <h1 className="text-2xl font-bold md:text-3xl">정보 확인 양식 점검 중</h1>
            <p className="mt-4 text-[15px] leading-relaxed">
              정보 확인 양식은 현재 서버 점검 중으로 잠시 닫아 두었습니다(1월 10일 이후 재오픈 예정). 추가 수정·보완 사항은
              카카오톡 또는 이메일(
              <a href={`mailto:${DIRECT_CONTACT.email}`} className="font-medium text-primary underline underline-offset-4">{DIRECT_CONTACT.email}</a>
              )로 편하게 전달해 주세요.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`mailto:${DIRECT_CONTACT.email}`} className={btn}>
                <Mail size={16} aria-hidden="true" /> 이메일로 전달하기
              </a>
            </div>
          </div>
        </div>
      </Wrap>
    );
  }
  return <InfoPageInner />;
}

function InfoPageInner() {
  const search = Route.useSearch();
  const searchK = search.k ?? null;
  // 첫 렌더(정적 HTML과 하이드레이션)는 항상 같은 '불러오는 중' 화면을 그려
  // 미리 생성된 HTML과 어긋나지 않게 하고, 링크 키 확인과 조회는 마운트 뒤에 한다.
  const [k, setK] = useState<string | null>(searchK);
  const [phase, setPhase] = useState<Phase>("loading");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "saved" | "error"; at?: string }>({ kind: "idle" });
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    setK(searchK);
  }, [searchK]);

  useEffect(() => {
    if (!k) {
      setPhase("invalid");
      return;
    }
    let alive = true;
    setPhase("loading");
    profileGet(k)
      .then((res) => {
        if (!alive) return;
        setProfile(normalizeProfile(res.data));
        setSavedAt(res.updated_at);
        setStatus({ kind: "idle" });
        setPhase("ready");
      })
      .catch((e: Error) => {
        if (!alive) return;
        setPhase(e.message === "forbidden" ? "invalid" : "error");
      });
    return () => {
      alive = false;
    };
  }, [k, reloadTick]);

  const upd = <S extends keyof Profile>(section: S, patch: Partial<Profile[S]>) => {
    setProfile((p) => (p ? { ...p, [section]: { ...p[section], ...patch } } : p));
    if (status.kind !== "idle") setStatus({ kind: "idle" });
  };
  const updArea = (id: string, patch: Partial<ProfileArea>) => {
    setProfile((p) => {
      if (!p) return p;
      const current = p.areas[id] ?? { name: "", scope: "", examples: "" };
      return { ...p, areas: { ...p.areas, [id]: { ...current, ...patch } } };
    });
    if (status.kind !== "idle") setStatus({ kind: "idle" });
  };
  const updStat = (index: number, patch: Partial<Profile["stats"]["fixed"][number]>) => {
    setProfile((p) => {
      if (!p) return p;
      const fixed = p.stats.fixed.map((s, i) => (i === index ? { ...s, ...patch } : s));
      return { ...p, stats: { ...p.stats, fixed } };
    });
    if (status.kind !== "idle") setStatus({ kind: "idle" });
  };
  const setStatExtra = (index: number, value: string) => {
    setProfile((p) => {
      if (!p) return p;
      const extras = p.stats.extras.map((e, i) => (i === index ? value : e));
      return { ...p, stats: { ...p.stats, extras } };
    });
    if (status.kind !== "idle") setStatus({ kind: "idle" });
  };
  const addStatExtra = () => setProfile((p) => (p ? { ...p, stats: { ...p.stats, extras: [...p.stats.extras, ""] } } : p));
  const removeStatExtra = (index: number) =>
    setProfile((p) => (p ? { ...p, stats: { ...p.stats, extras: p.stats.extras.filter((_, i) => i !== index) } } : p));

  const updMedia = (index: number, patch: Partial<ProfileMedia>) => {
    setProfile((p) => (p ? { ...p, media: p.media.map((m, i) => (i === index ? { ...m, ...patch } : m)) } : p));
    if (status.kind !== "idle") setStatus({ kind: "idle" });
  };
  const addMedia = () => setProfile((p) => (p ? { ...p, media: [...p.media, { name: "", relation: "", logo: "", link: "" }] } : p));
  const removeMedia = (index: number) =>
    setProfile((p) => (p ? { ...p, media: p.media.filter((_, i) => i !== index) } : p));

  async function onSave() {
    if (!k || !profile || saving) return;
    setSaving(true);
    try {
      const at = await profileSave(k, profile);
      setSavedAt(at);
      setStatus({ kind: "saved", at });
    } catch {
      setStatus({ kind: "error" });
    } finally {
      setSaving(false);
    }
  }

  if (phase === "invalid") {
    return (
      <Wrap narrow>
        <div className="py-16">
          <div className="card p-8 text-center">
            <p className="eyebrow mb-2">Euri Desk</p>
            <h1 className="text-2xl font-bold">잘못된 링크예요</h1>
            <p className="mt-3 text-sm text-muted-foreground">받으신 링크 주소를 다시 확인해 주세요.</p>
          </div>
        </div>
      </Wrap>
    );
  }

  if (phase === "error") {
    return (
      <Wrap narrow>
        <div className="py-16">
          <div className="card p-8 text-center">
            <h1 className="text-2xl font-bold">불러오지 못했어요</h1>
            <p className="mt-3 text-sm text-muted-foreground">잠시 후 다시 시도해 주세요.</p>
            <button type="button" onClick={() => setReloadTick((t) => t + 1)} className={`${btn} mt-5`}>
              다시 불러오기
            </button>
          </div>
        </div>
      </Wrap>
    );
  }

  if (phase === "loading" || !profile) {
    return (
      <Wrap narrow>
        <div className="py-16 text-center text-sm text-muted-foreground">불러오는 중…</div>
      </Wrap>
    );
  }

  const p = profile;

  return (
    <Wrap narrow>
      <div className="py-8 md:py-12">
        <p className="eyebrow mb-2">Euri Desk · 정보 확인</p>
        <h1 className="text-3xl font-bold md:text-4xl">사이트 정보 확인</h1>
        <p className="mt-3 text-[15px] leading-relaxed">
          사이트(euridesk)에 공개할 정보 가운데 <strong>변호사님만 확인해 주실 수 있는 항목</strong>을 모았습니다. 모르는 항목은
          비워 두셔도 됩니다. 비어 있는 항목은 사이트에 노출하지 않습니다.
        </p>
        <div className="mt-4 rounded-2xl bg-soft px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          <p>· 자동 임시 저장은 하지 않아요. 고친 뒤 아래 <strong>저장</strong> 버튼을 눌러 주세요.</p>
          <p>· 같은 링크로 다시 열면 저장해 둔 내용을 불러와 이어서 고칠 수 있어요.</p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void onSave();
        }}
      >
        <SectionCard
          no="01"
          title="SRA 등록 정보"
          lead="영국 SRA 공시 규정상 개인 사이트에 필요한 표기가 있는지는 Brabners 컴플라이언스 팀에 함께 확인해 주시면 좋습니다."
        >
          <TextInput
            id="sra-id"
            labelText="SRA 개인 등록 번호 (SRA ID)"
            value={p.sra.id}
            onChange={(v) => upd("sra", { id: v })}
            placeholder="예: 000000"
            maxLength={60}
          />
          <TextInput
            id="sra-office"
            labelText="Brabners의 SRA 등록 번호 (사무소)"
            value={p.sra.officeId}
            onChange={(v) => upd("sra", { officeId: v })}
            placeholder="사무소 번호를 알고 계시면 적어 주세요"
            maxLength={60}
          />
          <RadioGroup
            name="sra-display"
            legend="사이트 표기 방식"
            value={p.sra.display}
            onChange={(v) => upd("sra", { display: v })}
            options={SRA_DISPLAY_OPTIONS}
          />
        </SectionCard>

        <SectionCard
          no="02"
          title="공식 직함"
          lead={
            <>
              지금 사이트 곳곳에 직함이 서로 다르게 적혀 있습니다(헤더 ‘Solicitor · Brabners’, 페이지 설명 ‘Solicitor, Tax Partner’,
              Korea Desk 배너 ‘Partner · Korea Desk’ 등). 하나로 통일하려고 합니다.
            </>
          }
        >
          <TextInput
            id="title-en"
            labelText="영문 공식 직함 (Brabners 공식 표기 그대로)"
            value={p.title.officialEn}
            onChange={(v) => upd("title", { officialEn: v })}
            placeholder="예: Partner, Korea Desk"
            maxLength={160}
          />
          <TextInput
            id="title-ko"
            labelText="한글 직함"
            value={p.title.ko}
            onChange={(v) => upd("title", { ko: v })}
            placeholder="예: 파트너 · Korea Desk"
            maxLength={80}
          />
          <TextInput
            id="title-short"
            labelText="짧은 표기 (헤더용, 20자 이내)"
            value={p.title.short}
            onChange={(v) => upd("title", { short: v })}
            placeholder="예: Solicitor · Brabners"
            maxLength={40}
            hint="사이트 헤더의 이름 아래 작은 글씨에 들어갑니다."
          />
          <TextInput
            id="title-role"
            labelText="Korea Desk 내 역할"
            value={p.title.koreaDeskRole}
            onChange={(v) => upd("title", { koreaDeskRole: v })}
            placeholder="예: Head, Lead 등"
            maxLength={80}
          />
          <TextInput
            id="title-team"
            labelText="소속 팀"
            value={p.title.team}
            onChange={(v) => upd("title", { team: v })}
            placeholder="예: Tax, Corporate 등"
            maxLength={80}
          />
        </SectionCard>

        <SectionCard
          no="03"
          title="전문 분야 업무 범위"
          lead="홈의 카드 4개에 들어갑니다. 카드당 1~2문장, 실제로 하시는 업무 위주로 적어 주세요. 분야명을 바꾸거나 빼고 싶으시면 ‘분야명 수정’란에 적어 주세요."
        >
          {PRACTICE_DEFS.map((d, i) => {
            const a = p.areas[d.id] ?? { name: "", scope: "", examples: "" };
            return (
              <div key={d.id} className="rounded-2xl border bg-background/60 p-4">
                <h3 className="text-base font-bold">
                  {i + 1}. {d.title}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">현재 표기: {d.current}</p>
                <div className="mt-3 space-y-3">
                  <TextInput
                    id={`area-${d.id}-name`}
                    labelText="분야명 수정"
                    value={a.name}
                    onChange={(v) => updArea(d.id, { name: v })}
                    placeholder={`비워 두면 ‘${d.title}’ 그대로`}
                    maxLength={60}
                  />
                  <TextArea
                    id={`area-${d.id}-scope`}
                    labelText="업무 범위 (1~2문장)"
                    value={a.scope}
                    onChange={(v) => updArea(d.id, { scope: v })}
                    placeholder="실제로 하시는 업무 위주로 1~2문장"
                    rows={3}
                    maxLength={400}
                  />
                  <TextInput
                    id={`area-${d.id}-examples`}
                    labelText="대표 업무 예시 (선택, 3개 이내)"
                    value={a.examples}
                    onChange={(v) => updArea(d.id, { examples: v })}
                    placeholder="예: 영국 법인 설립, 지점 개설 (쉼표로 구분)"
                    maxLength={200}
                  />
                </div>
              </div>
            );
          })}

          <div>
            <p className="text-sm font-medium">추가할 분야 (소개 페이지에 언급된 항목입니다)</p>
            <div className="mt-2 grid gap-2">
              {EXTRA_AREA_DEFS.map((d) => {
                const on = p.extraAreas.checked.includes(d.id);
                return (
                  <div key={d.id}>
                    <Check
                      id={`extra-area-${d.id}`}
                      checked={on}
                      onChange={(v) =>
                        upd("extraAreas", {
                          checked: v ? [...p.extraAreas.checked, d.id] : p.extraAreas.checked.filter((x) => x !== d.id),
                        })
                      }
                    >
                      {d.label}
                    </Check>
                    {d.id === "other" && on && (
                      <div className="mt-2">
                        <TextInput
                          id="extra-area-other"
                          labelText="기타 분야"
                          value={p.extraAreas.other}
                          onChange={(v) => upd("extraAreas", { other: v })}
                          placeholder="추가할 분야를 적어 주세요"
                          maxLength={100}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </SectionCard>

        <SectionCard
          no="04"
          title="신뢰 섹션 · 실적·기관·매체"
          lead="홈 상단에 숫자와 기관명을 보여 주는 띠를 넣으려고 합니다. 공개해도 되는 사실만 적어 주세요."
        >
          <div>
            <h3 className="text-base font-bold">4-1. 숫자 (3~4개)</h3>
            <div className="mt-3 space-y-3">
              {STAT_DEFS.map((label, i) => {
                const s = p.stats.fixed[i] ?? { keep: false, text: "" };
                return (
                  <div key={label} className="rounded-2xl border bg-background/60 p-4">
                    <p className="text-sm font-semibold">{label}</p>
                    <div className="mt-2">
                      <Check
                        id={`stat-${i}-keep`}
                        checked={s.keep}
                        onChange={(v) => updStat(i, { keep: v })}
                      >
                        그대로 사용
                      </Check>
                    </div>
                    <div className="mt-2">
                      <TextInput
                        id={`stat-${i}-text`}
                        labelText="수정 또는 추가"
                        value={s.text}
                        onChange={(v) => updStat(i, { text: v })}
                        placeholder="바꿀 문구가 있으면 적어 주세요"
                        maxLength={120}
                      />
                    </div>
                  </div>
                );
              })}
              {p.stats.extras.map((value, i) => (
                <div key={i} className="rounded-2xl border bg-background/60 p-4">
                  <label className={lbl} htmlFor={`stat-extra-${i}`}>
                    추가 숫자 {i + 1}
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      id={`stat-extra-${i}`}
                      className={`${field} mt-0 min-w-0 flex-1`}
                      value={value}
                      onChange={(e) => setStatExtra(i, e.target.value)}
                      placeholder={i === 0 ? "예: 자문한 한국 기업 수, 강연 횟수, 칼럼 수 등" : "추가할 숫자나 문구"}
                      maxLength={120}
                    />
                    <button
                      type="button"
                      onClick={() => removeStatExtra(i)}
                      className="shrink-0 rounded-full border px-3 py-2 text-xs text-muted-foreground hover:bg-soft"
                      aria-label={`추가 숫자 ${i + 1} 지우기`}
                    >
                      지우기
                    </button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addStatExtra} className={`${btnGhost} min-h-10 px-4 py-1.5 text-sm`}>
                + 추가 숫자 넣기
              </button>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-base font-bold">4-2. 기관·매체</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">로고 사용이 어려우면 이름만 글자로 넣습니다.</p>
            <div className="mt-3 space-y-3">
              {p.media.map((m, i) => (
                <div key={i} className="rounded-2xl border bg-background/60 p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <TextInput
                      id={`media-${i}-name`}
                      labelText="이름"
                      value={m.name}
                      onChange={(v) => updMedia(i, { name: v })}
                      placeholder="기관·매체 이름"
                      maxLength={80}
                    />
                    <TextInput
                      id={`media-${i}-relation`}
                      labelText="관계 (강연/칼럼/소속 등)"
                      value={m.relation}
                      onChange={(v) => updMedia(i, { relation: v })}
                      placeholder="예: 강연, 칼럼, 소속"
                      maxLength={60}
                    />
                  </div>
                  <div className="mt-3">
                    <RadioGroup
                      name={`media-${i}-logo`}
                      legend="로고 사용 가능?"
                      value={m.logo}
                      onChange={(v) => updMedia(i, { logo: v })}
                      options={LOGO_OPTIONS}
                    />
                  </div>
                  <div className="mt-3">
                    <TextInput
                      id={`media-${i}-link`}
                      labelText="링크 (선택)"
                      value={m.link}
                      onChange={(v) => updMedia(i, { link: v })}
                      placeholder="https://"
                      maxLength={300}
                      type="url"
                    />
                  </div>
                  {i >= 3 && (
                    <button
                      type="button"
                      onClick={() => removeMedia(i)}
                      className="mt-3 rounded-full border px-3 py-1.5 text-xs text-muted-foreground hover:bg-soft"
                    >
                      이 행 지우기
                    </button>
                  )}
                </div>
              ))}
              <button type="button" onClick={addMedia} className={`${btnGhost} min-h-10 px-4 py-1.5 text-sm`}>
                + 기관·매체 행 추가
              </button>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-base font-bold">4-3. 사진</h3>
            <div className="mt-3 space-y-3">
              <Check id="photo-lecture" checked={p.photos.lecture} onChange={(v) => upd("photos", { lecture: v })}>
                강연 사진 제공 가능
              </Check>
              {p.photos.lecture && (
                <div className="space-y-3 rounded-2xl border bg-background/60 p-4">
                  <TextInput
                    id="photo-lecture-count"
                    labelText="장수"
                    value={p.photos.lectureCount}
                    onChange={(v) => upd("photos", { lectureCount: v })}
                    placeholder="예: 3장"
                    maxLength={40}
                  />
                  <RadioGroup
                    name="photo-lecture-consent"
                    legend="사진 속 다른 분들의 게재 동의"
                    value={p.photos.lectureConsent}
                    onChange={(v) => upd("photos", { lectureConsent: v })}
                    options={CONSENT_OPTIONS}
                  />
                </div>
              )}
              <Check id="photo-profile" checked={p.photos.profile} onChange={(v) => upd("photos", { profile: v })}>
                공유용 프로필 사진 사용 가능
              </Check>
              {p.photos.profile && (
                <div className="rounded-2xl border bg-background/60 p-4">
                  <TextInput
                    id="photo-profile-which"
                    labelText="사용할 사진"
                    value={p.photos.profileWhich}
                    onChange={(v) => upd("photos", { profileWhich: v })}
                    placeholder="현재 히어로·배너 사진 중 사용할 사진"
                    maxLength={200}
                  />
                </div>
              )}
            </div>
          </div>
        </SectionCard>

        <SectionCard
          no="05"
          title="히어로 메인 카피"
          lead="사이트 첫 화면의 큰 제목입니다. 한국 방문자를 위해 한국어를 메인으로, 영어를 보조로 바꾸려고 합니다."
        >
          <div className="rounded-2xl bg-soft px-4 py-3 text-sm leading-relaxed">
            <p className="text-xs font-semibold text-muted-foreground">현재</p>
            <p className="mt-1">
              <span className="font-medium">큰 제목:</span> Connecting Korea and the UK. Enabling International Business.
            </p>
            <p className="mt-0.5">
              <span className="font-medium">설명:</span> 한국과 영국을 잇는 법률·세무 전문성으로 기업과 개인의 국경 간 비즈니스를
              지원하는 영국 변호사 윤유리입니다.
            </p>
          </div>
          <RadioGroup
            name="hero-choice"
            legend="마음에 드는 안을 골라 주세요 (수정해도 좋습니다)"
            value={p.hero.choice}
            onChange={(v) => upd("hero", { choice: v })}
            options={HERO_OPTIONS}
          />
          {p.hero.choice === "custom" && (
            <TextInput
              id="hero-custom"
              labelText="직접 작성한 큰 제목"
              value={p.hero.custom}
              onChange={(v) => upd("hero", { custom: v })}
              placeholder="첫 화면 큰 제목"
              maxLength={160}
            />
          )}
          <TextArea
            id="hero-desc"
            labelText="설명 문장 (현재대로 / 수정안)"
            value={p.hero.desc}
            onChange={(v) => upd("hero", { desc: v })}
            placeholder="현재대로 쓰려면 ‘현재대로’라고 적어 주세요."
            rows={3}
            maxLength={400}
          />
          <RadioGroup
            name="hero-cta"
            legend="첫 화면 대표 버튼 1개"
            value={p.hero.cta}
            onChange={(v) => upd("hero", { cta: v })}
            options={HERO_CTA_OPTIONS}
          />
        </SectionCard>

        <SectionCard
          no="06"
          title="개인 도메인"
          lead="지금 주소(appsintoss.github.io/euridesk)는 검색엔진·AI 노출과 신뢰도 면에서 불리해서 개인 도메인 연결을 권장합니다. 예시 형식: euriyoon.com, euriyoon.co.uk, euriyoon.kr (구입 가능 여부는 별도 확인)"
        >
          <TextInput
            id="domain-existing"
            labelText="이미 갖고 계신 도메인"
            value={p.domain.existing}
            onChange={(v) => upd("domain", { existing: v })}
            placeholder="예: euriyoon.com"
            maxLength={200}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <TextInput
              id="domain-wish1"
              labelText="원하는 주소 1순위"
              value={p.domain.wish1}
              onChange={(v) => upd("domain", { wish1: v })}
              placeholder="1순위"
              maxLength={120}
            />
            <TextInput
              id="domain-wish2"
              labelText="원하는 주소 2순위"
              value={p.domain.wish2}
              onChange={(v) => upd("domain", { wish2: v })}
              placeholder="2순위"
              maxLength={120}
            />
            <TextInput
              id="domain-wish3"
              labelText="원하는 주소 3순위"
              value={p.domain.wish3}
              onChange={(v) => upd("domain", { wish3: v })}
              placeholder="3순위"
              maxLength={120}
            />
          </div>
          <RadioGroup
            name="domain-payer"
            legend="도메인 비용 부담 / 관리 주체"
            value={p.domain.payer}
            onChange={(v) => upd("domain", { payer: v })}
            options={PAYER_OPTIONS}
          />
          {p.domain.payer === "other" && (
            <TextInput
              id="domain-payer-other"
              labelText="기타 (부담·관리 주체)"
              value={p.domain.payerOther}
              onChange={(v) => upd("domain", { payerOther: v })}
              placeholder="적어 주세요"
              maxLength={120}
            />
          )}
          <RadioGroup
            name="domain-brand"
            legend="Brabners 브랜드명을 도메인에 넣어도 되는지"
            value={p.domain.brand}
            onChange={(v) => upd("domain", { brand: v })}
            options={BRAND_OPTIONS}
          />
        </SectionCard>

        <SectionCard no="07" title="마지막 확인">
          <Check id="final-publish" checked={p.final.publish} onChange={(v) => upd("final", { publish: v })}>
            위 내용을 사이트에 공개해도 됩니다.
          </Check>
          <div>
            <Check id="final-review" checked={p.final.review} onChange={(v) => upd("final", { review: v })}>
              Brabners 내부 검토(컴플라이언스·마케팅)가 필요합니다.
            </Check>
            {p.final.review && (
              <div className="mt-2">
                <TextInput
                  id="final-reviewer"
                  labelText="담당자"
                  value={p.final.reviewer}
                  onChange={(v) => upd("final", { reviewer: v })}
                  placeholder="담당자 이름·팀"
                  maxLength={120}
                />
              </div>
            )}
          </div>
          <TextArea
            id="final-notes"
            labelText="그 밖에 전하실 말씀"
            value={p.final.notes}
            onChange={(v) => upd("final", { notes: v })}
            placeholder="자유롭게 적어 주세요"
            rows={4}
            maxLength={2000}
          />
          <TextInput
            id="final-author"
            labelText="작성자 이름"
            value={p.final.author}
            onChange={(v) => upd("final", { author: v })}
            placeholder="예: 윤유리"
            maxLength={80}
            autoComplete="name"
          />
        </SectionCard>

        <div className="sticky bottom-0 z-20 -mx-5 mt-6 border-t bg-card/95 px-5 py-3 backdrop-blur md:mx-0 md:rounded-2xl md:border md:px-5 md:shadow-card">
          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 text-sm text-muted-foreground" role="status" aria-live="polite">
              {status.kind === "saved" ? (
                <span className="font-medium text-primary">저장됐어요 · {fmtSavedAt(status.at)}</span>
              ) : status.kind === "error" ? (
                <span className="text-red-600">저장에 실패했어요. 잠시 후 다시 시도해 주세요.</span>
              ) : savedAt ? (
                <>마지막 저장 · {fmtSavedAt(savedAt)}</>
              ) : (
                <>아직 저장 전이에요</>
              )}
            </p>
            <button type="submit" disabled={saving} className={`${btn} shrink-0 px-8 disabled:opacity-50`}>
              {saving ? "저장 중…" : "저장"}
            </button>
          </div>
        </div>
        <div className="h-6" aria-hidden="true" />
      </form>
    </Wrap>
  );
}
