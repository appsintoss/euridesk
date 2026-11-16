import { createFileRoute } from "@tanstack/react-router";
import { Wrap, Faqs, Disclaimer, Cta } from "@/components/site";
import { FAQ, faqLd, pageHead } from "@/lib/content";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("자주 묻는 질문 | 영국 법률·세무 FAQ – 윤유리", "영국 법인 설립, 주재원 이중과세, 세무연도, SDLT, HMRC 서신, 세무 실사, 한영 상속, 한국어 상담에 대한 8가지 답변.", "/faq", [faqLd(FAQ)]),
  component: FaqPage,
});

function FaqPage() {
  return (
    <Wrap narrow>
      <div className="py-10">
        <h1 className="mb-3 text-4xl font-bold">자주 묻는 질문</h1>
        <p className="mb-6 text-muted-foreground">영국 법률·세무와 관련해 자주 받는 질문에 짧게 답합니다.</p>
        <Faqs items={FAQ} />
        <Cta text="질문에 대한 답이 개별 사안에 어떻게 적용되는지 확인이 필요하신가요?" label="Brabners Korea Desk 상담 문의" />
        <Disclaimer />
      </div>
    </Wrap>
  );
}
