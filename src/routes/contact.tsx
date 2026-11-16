import { createFileRoute } from "@tanstack/react-router";
import { Wrap, Ext, btn } from "@/components/site";
import { KOREA_DESK, pageHead } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact | Brabners Korea Desk 문의 – 윤유리", "영국 법률·세무 자문 문의는 Brabners Korea Desk 공식 접수 경로로 안내합니다. 강연, 인터뷰, 협업 문의도 받습니다.", "/contact"),
  component: () => (
    <Wrap narrow>
      <div className="py-10">
        <h1 className="mb-4 text-4xl font-bold">Contact</h1>
        <p className="mb-6">법률·세무 자문 문의는 Brabners Korea Desk의 접수 경로로 안내합니다. 강연, 인터뷰, 협업 문의도 받습니다.</p>
        <Ext href={KOREA_DESK} className={btn}>Korea Desk 문의</Ext>
        <p className="mt-6 text-sm text-muted-foreground">강연·미디어 문의 양식은 별도로 제공됩니다.</p>
      </div>
    </Wrap>
  ),
});
