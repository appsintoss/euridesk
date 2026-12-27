import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Copy, Mail, Phone } from "lucide-react";
import { Wrap, Ext, btn, btnGhost, field, label } from "@/components/site";
import { DB_MAINTENANCE_MODE, DIRECT_CONTACT, KOREA_DESK, pageHead } from "@/lib/content";
import { submitInquiry, type InquiryTopic } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact | Brabners Korea Desk 문의 – 윤유리", "영국 법률·세무 자문 문의는 Brabners Korea Desk 공식 경로로 안내합니다. 윤유리 변호사에게 이메일·전화로 직접 문의할 수 있습니다.", "/contact"),
  component: Page,
});

const TOPICS: InquiryTopic[] = ["강연", "미디어", "협업", "기타"];

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 fallback으로 넘어간다.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function DirectContactCard() {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const { email, phone, phoneHref } = DIRECT_CONTACT;

  async function onCopy() {
    const ok = await copyText(email);
    setCopied(ok ? "ok" : "fail");
    window.setTimeout(() => setCopied("idle"), 2400);
  }

  return (
    <section className="contact-direct card p-6 md:p-8" aria-labelledby="direct-contact-title">
      <p className="eyebrow mb-2">Direct contact</p>
      <h2 id="direct-contact-title" className="text-xl font-bold md:text-2xl">윤유리 변호사에게 직접 문의하기</h2>
      <p className="mt-2 text-[15px] text-muted-foreground">
        현재 온라인 문의 폼 점검 중으로, 아래 이메일로 직접 연락해 주세요.
      </p>

      <div className="mt-5">
        <a href={`mailto:${email}`} className="contact-direct-email">{email}</a>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a href={`mailto:${email}`} className={btn}>
            <Mail size={16} aria-hidden="true" /> 이메일 보내기
          </a>
          <button type="button" onClick={onCopy} className={btnGhost} aria-live="polite">
            {copied === "ok" ? <><Check size={16} aria-hidden="true" /> 복사되었습니다</> : <><Copy size={16} aria-hidden="true" /> 이메일 주소 복사</>}
          </button>
        </div>
        {copied === "fail" && (
          <p className="mt-2 text-sm text-red-600" role="alert">
            자동 복사가 안 되었습니다. 주소를 길게 눌러 복사해 주세요: {email}
          </p>
        )}
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px]">
        <span className="inline-flex items-center gap-1.5 font-semibold"><Phone size={15} aria-hidden="true" /> 전화</span>
        <a href={phoneHref} className="font-semibold text-primary underline underline-offset-4">{phone}</a>
      </p>

      <p className="mt-5 text-sm text-muted-foreground" lang="en">
        Our online inquiry form is temporarily unavailable. Please contact Euri Yoon directly at{" "}
        <a href={`mailto:${email}`} className="font-medium text-foreground underline underline-offset-2">{email}</a>{" "}
        or {phone}.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        온라인 문의 폼은 점검 후 다시 열 예정입니다. 보내주신 문의는 확인 후 순서대로 답변드립니다.
      </p>
    </section>
  );
}

function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>("강연");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await submitInquiry({ name, email, topic, message, website });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card p-6">
        <h2 className="text-xl font-bold">문의가 접수되었어요</h2>
        <p className="mt-2 text-sm text-muted-foreground">남겨주신 이메일로 확인 후 연락드리겠습니다. 감사합니다.</p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setStatus("idle");
          }}
          className={`${btn} mt-5`}
        >
          새 문의 작성
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6">
      <h2 className="text-xl font-bold">강연 · 미디어 · 협업 문의</h2>
      <p className="mt-1 text-sm text-muted-foreground">영국 진출, 한영 비즈니스, 강연·인터뷰·협업 제안을 받습니다.</p>

      <label className={label} htmlFor="inq-name">이름</label>
      <input id="inq-name" className={field} value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} autoComplete="name" />

      <label className={label} htmlFor="inq-email">이메일</label>
      <input id="inq-email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={160} autoComplete="email" placeholder="name@example.com" />

      <label className={label} htmlFor="inq-topic">문의 유형</label>
      <select id="inq-topic" className={field} value={topic} onChange={(e) => setTopic(e.target.value as InquiryTopic)}>
        {TOPICS.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <label className={label} htmlFor="inq-message">문의 내용</label>
      <textarea id="inq-message" className={`${field} min-h-32`} value={message} onChange={(e) => setMessage(e.target.value)} required minLength={5} maxLength={4000} placeholder="행사·매체 정보, 일정, 문의 내용을 적어주세요." />

      <div className="hidden" aria-hidden="true">
        <label htmlFor="inq-website">Website</label>
        <input id="inq-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <p className="mt-3 text-xs text-muted-foreground">보내주신 이름·이메일·문의 내용은 문의 응대 목적으로만 사용합니다.</p>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600" role="alert">전송에 실패했어요. 잠시 후 다시 시도하시거나 이메일로 연락 주세요.</p>
      )}

      <button type="submit" disabled={status === "sending"} className={`${btn} mt-5 w-full justify-center py-3 disabled:opacity-50`}>
        {status === "sending" ? "보내는 중…" : "문의 보내기"}
      </button>
    </form>
  );
}

function Page() {
  return (
    <Wrap narrow>
      <div className="py-10">
        <h1 className="mb-4 text-4xl font-bold">Contact</h1>
        {DB_MAINTENANCE_MODE && <DirectContactCard />}
        <div className={`card p-6${DB_MAINTENANCE_MODE ? " mt-6" : ""}`}>
          <h2 className="text-xl font-bold">법률 · 세무 자문 문의</h2>
          <p className="mt-2 text-sm text-muted-foreground">영국 법률·세무 자문 문의는 Brabners Korea Desk의 공식 접수 경로로 안내합니다.</p>
          <Ext href={KOREA_DESK} className={`${btn} mt-4`}>Korea Desk 공식 페이지 <ArrowRight size={16} aria-hidden="true" /></Ext>
        </div>
        {!DB_MAINTENANCE_MODE && (
          <div className="mt-6">
            <InquiryForm />
          </div>
        )}
      </div>
    </Wrap>
  );
}
