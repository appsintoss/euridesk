import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Wrap, btn, btnGhost, field } from "@/components/site";
import { listInquiries, updateInquiry, type Inquiry, type InquiryStatus } from "@/lib/contact";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Euri Desk 어드민" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: AdminPage,
});

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: "새 문의",
  in_progress: "처리 중",
  done: "완료",
};

const STATUS_STYLE: Record<InquiryStatus, string> = {
  new: "bg-primary text-primary-foreground",
  in_progress: "bg-amber-100 text-amber-900",
  done: "bg-soft text-muted-foreground",
};

function fmt(iso: string) {
  return new Date(iso).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function AdminPage() {
  const [token, setToken] = useState("");
  const [authed, setAuthed] = useState(false);
  const [items, setItems] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("euridesk_admin_token") : null;
    if (saved) {
      setToken(saved);
      void load(saved, "all");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = useCallback(async (t: string, f: InquiryStatus | "all") => {
    setLoading(true);
    setErr("");
    try {
      const list = await listInquiries(t, f);
      setItems(list);
      setAuthed(true);
      sessionStorage.setItem("euridesk_admin_token", t);
    } catch (e) {
      if ((e as Error).message === "unauthorized") {
        setAuthed(false);
        setErr("토큰이 맞지 않아요.");
        sessionStorage.removeItem("euridesk_admin_token");
      } else {
        setErr("목록을 불러오지 못했어요.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  async function changeStatus(it: Inquiry, status: InquiryStatus) {
    try {
      await updateInquiry(token, it.id, status, notes[it.id] ?? it.admin_note ?? undefined);
      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, status, admin_note: notes[it.id] ?? x.admin_note } : x)));
      if (filter !== "all" && filter !== status) setItems((prev) => prev.filter((x) => x.id !== it.id));
    } catch {
      setErr("변경에 실패했어요.");
    }
  }

  async function saveNote(it: Inquiry) {
    try {
      await updateInquiry(token, it.id, it.status, notes[it.id] ?? it.admin_note ?? "");
      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, admin_note: notes[it.id] ?? x.admin_note } : x)));
    } catch {
      setErr("메모 저장에 실패했어요.");
    }
  }

  if (!authed) {
    return (
      <Wrap narrow>
        <div className="py-10">
          <h1 className="mb-4 text-3xl font-bold">Euri Desk 어드민</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              load(token.trim(), filter);
            }}
            className="card p-6"
          >
            <label className="text-sm font-medium" htmlFor="admin-token">관리자 토큰</label>
            <input id="admin-token" type="password" className={field} value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
            {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
            <button type="submit" className={`${btn} mt-4`} disabled={loading || !token.trim()}>{loading ? "확인 중…" : "들어가기"}</button>
          </form>
        </div>
      </Wrap>
    );
  }

  return (
    <Wrap>
      <div className="py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">문의 CRM</h1>
          <div className="flex gap-2">
            {(["all", "new", "in_progress", "done"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  void load(token, f);
                }}
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm ${filter === f ? "bg-primary text-primary-foreground" : "hover:bg-soft"}`}
              >
                {f === "all" ? "전체" : STATUS_LABEL[f]}
              </button>
            ))}
            <button type="button" onClick={() => load(token, filter)} className="whitespace-nowrap rounded-full border px-3 py-1.5 text-sm hover:bg-soft">
              새로고침
            </button>
          </div>
        </div>
        {err && <p className="mb-3 text-sm text-red-600">{err}</p>}
        {loading && <p className="text-sm text-muted-foreground">불러오는 중…</p>}
        {!loading && items.length === 0 && <p className="text-sm text-muted-foreground">문의가 없어요.</p>}
        <div className="grid gap-3">
          {items.map((it) => (
            <article key={it.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[it.status]}`}>{STATUS_LABEL[it.status]}</span>
                <span className="text-xs font-semibold text-muted-foreground">{it.topic}</span>
                <span className="text-xs text-muted-foreground">{fmt(it.created_at)}</span>
              </div>
              <h2 className="mt-2 text-base font-bold">{it.name} · <a className="underline underline-offset-2" href={`mailto:${it.email}`}>{it.email}</a></h2>
              <p className="mt-2 whitespace-pre-wrap text-sm">{it.message}</p>
              <textarea
                className={`${field} mt-3 min-h-16 text-sm`}
                placeholder="관리 메모"
                value={notes[it.id] ?? it.admin_note ?? ""}
                onChange={(e) => setNotes((p) => ({ ...p, [it.id]: e.target.value }))}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {it.status !== "in_progress" && <button type="button" onClick={() => changeStatus(it, "in_progress")} className={`${btnGhost} px-3 py-1.5 text-sm`}>처리 중</button>}
                {it.status !== "done" && <button type="button" onClick={() => changeStatus(it, "done")} className={`${btn} px-3 py-1.5 text-sm`}>완료</button>}
                {it.status !== "new" && <button type="button" onClick={() => changeStatus(it, "new")} className={`${btnGhost} px-3 py-1.5 text-sm`}>새 문의로</button>}
                <button type="button" onClick={() => saveNote(it)} className={`${btnGhost} px-3 py-1.5 text-sm`}>메모 저장</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Wrap>
  );
}
