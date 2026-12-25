import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Mic2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wrap, Ext, Disclaimer } from "@/components/site";
import { SPEAKING_TOPICS, SPEAKER_ACTIVITY, KOREA_DESK, B, LAWYER, pageHead, speakingOutline } from "@/lib/content";

export const Route = createFileRoute("/speaking")({
  head: () => pageHead("Speaking | 기관·VC·기업 강연 주제 – 윤유리", "윤유리 · Brabners 세무 파트너, 코리아데스크 헤드의 강연 주제: 영국 진출 구조, 주재원 이중과세, 상업용 부동산과 기업 인수 세무 실사. 강연 개요와 섭외 안내.", "/speaking"),
  component: SpeakingPage,
});

function TopicCard({ topic }: { topic: (typeof SPEAKING_TOPICS)[number] }) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState(false);
  const outline = speakingOutline(topic);
  async function copy() {
    try {
      await navigator.clipboard.writeText(outline);
      setCopied(true);
      setFallback(false);
    } catch {
      setCopied(false);
      setFallback(true);
    }
  }
  return (
    <article className="card flex h-full flex-col p-6">
      <div className="mb-4 flex items-center justify-between border-b pb-3 text-sm">
        <span className="font-semibold">주제 {topic.id}</span>
        <span className="text-muted-foreground">권장 시간 {topic.minutes}분</span>
      </div>
      <h2 className="text-xl font-bold">{topic.title}</h2>
      <p className="mt-4 text-sm text-muted-foreground"><span className="font-medium text-foreground">추천 대상</span><br />{topic.audience}</p>
      <ul className="mb-6 mt-5 list-disc space-y-3 pl-5 text-sm">
        {topic.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <Button variant="outline" onClick={copy} className="mt-auto h-auto min-h-10 w-full whitespace-normal py-2.5">
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />} 기획서용 개요 복사
      </Button>
      <p role="status" className="mt-2 min-h-6 text-sm text-muted-foreground">{copied ? "개요가 복사되었습니다." : fallback ? "자동 복사를 사용할 수 없습니다. 아래 개요를 선택해 복사해 주세요." : ""}</p>
      {fallback && <textarea aria-label={`주제 ${topic.id} 개요`} readOnly value={outline} onFocus={(event) => event.currentTarget.select()} className="mt-2 min-h-56 w-full rounded-md border bg-background p-3 text-sm" />}
    </article>
  );
}

function SpeakingPage() {
  return (
    <Wrap>
      <section className="pb-8 pt-10">
        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"><Mic2 size={18} aria-hidden="true" /> 기관 · VC · 기업 세미나</p>
        <h1 className="text-3xl font-bold md:text-4xl">윤유리 강연 주제</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">영국 진출부터 주재원 세무, 투자·인수 실사까지. 한영 비즈니스의 주요 법률·세무 질문을 한국어로 다룹니다.</p>
      </section>
      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        {SPEAKING_TOPICS.map((topic) => <TopicCard key={topic.id} topic={topic} />)}
      </div>
      <section className="mt-10 border-t py-8">
        <h2 className="mb-4 text-2xl font-bold">연사 소개 · 주요 활동</h2>
        <h3 className="mb-2 text-lg font-semibold">윤유리 · Brabners {LAWYER.titleKo}</h3>
        <p className="max-w-3xl text-muted-foreground">영국 로펌 Brabners의 {LAWYER.team} 팀에서 세무 파트너(Tax Partner), 코리아데스크(Korea Desk) 헤드로 일하며, 한국 기업의 영국 진출, 한영 국제 세무, 주재원과 글로벌 모빌리티, 부동산 투자 및 기업 인수 관련 법률·세무를 다룹니다. 한국어와 영어로 기업과 개인을 지원합니다.</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
          <li>{LAWYER.titleShort} · {LAWYER.credentials}</li>
          <li>{SPEAKER_ACTIVITY}</li>
          <li>한국 기업 대상 강연·세미나 및 한영 비즈니스 자문</li>
          <li>Brabners Insights·Korea Weekly 영국 법률·세무 칼럼 집필</li>
        </ul>
        <Ext href={B + "/people/euri-yoon"} className="mt-4 inline-block text-sm underline underline-offset-4">Brabners 공식 연사 프로필 ↗</Ext>
      </section>
      <section className="border-t py-8">
        <h2 className="mb-3 text-2xl font-bold">강연·세미나 섭외 문의</h2>
        <p className="mb-5 text-muted-foreground">주제, 대상, 일정 및 진행 방식은 Brabners Korea Desk를 통해 문의해 주세요.</p>
        <Button asChild className="h-auto min-h-10 whitespace-normal py-3"><Ext href={KOREA_DESK}>Brabners Korea Desk 강연·세미나 섭외 문의 ↗</Ext></Button>
        <Disclaimer />
      </section>
    </Wrap>
  );
}