// Euri Desk contact endpoint (Supabase Edge Function) — public anon key, protected by RLS.
export const CONTACT_URL = "https://fpczzpitlpjeqaldpdcq.supabase.co/functions/v1/euridesk-contact";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZwY3p6cGl0bHBqZXFhbGRwZGNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4OTQzNjksImV4cCI6MjExMjQ3MDM2OX0.DW-p7SiGBg877Kvf_Aj1wNL_s109d_UduLQzOT1k3tY";

export type InquiryTopic = "강연" | "미디어" | "협업" | "기타";
export type InquiryStatus = "new" | "in_progress" | "done";

export type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  status: InquiryStatus;
  admin_note: string | null;
  updated_at: string;
};

const baseHeaders = {
  "Content-Type": "application/json",
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
};

export async function submitInquiry(input: {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  website?: string;
}): Promise<{ ok: boolean }> {
  const res = await fetch(CONTACT_URL, {
    method: "POST",
    headers: baseHeaders,
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("contact_submit_failed");
  return (await res.json()) as { ok: boolean };
}

export async function listInquiries(token: string, status?: InquiryStatus | "all"): Promise<Inquiry[]> {
  const res = await fetch(CONTACT_URL, {
    method: "POST",
    headers: { ...baseHeaders, "x-admin-token": token },
    body: JSON.stringify({ action: "list", status: status && status !== "all" ? status : "" }),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error("list_failed");
  const data = (await res.json()) as { ok: boolean; inquiries?: Inquiry[] };
  return data.inquiries ?? [];
}

export async function updateInquiry(
  token: string,
  id: string,
  status: InquiryStatus,
  adminNote?: string,
): Promise<void> {
  const res = await fetch(CONTACT_URL, {
    method: "POST",
    headers: { ...baseHeaders, "x-admin-token": token },
    body: JSON.stringify({ action: "update", id, status, admin_note: adminNote }),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error("update_failed");
}
