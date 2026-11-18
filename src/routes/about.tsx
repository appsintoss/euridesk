import { createFileRoute } from "@tanstack/react-router";
import { Wrap, Ext } from "@/components/site";
import { B, PROFILE_SLOTS, pageHead } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => pageHead("소개 | 윤유리 Solicitor · Brabners Tax Partner", "영국 로펌 Brabners의 세무(Tax) 파트너 윤유리 Solicitor. 칼럼 집필, KOCHAM 강연, 저서 『어번던스 코드』(2026).", "/about"),
  component: About,
});

function About() {
  return (
    <Wrap narrow>
      <article className="prose-law py-10">
        <h1 className="mb-4 text-4xl font-bold">윤유리 Solicitor</h1>
        <p>영국 로펌 Brabners의 세무(Tax) 파트너로, 한국과 영국을 잇는 국제 비즈니스 법률·세무를 다룹니다. 한국어와 영어로 한국 기업, 주재원, 한영 양국에 연결된 개인을 지원합니다.</p>
        <h2>자격·직함·등록 정보</h2>
        <ul>{PROFILE_SLOTS.map((slot) => <li key={slot}>{slot}</li>)}</ul>
        <p className="text-sm text-muted-foreground">공식 등록 정보와 직함·전문 분야의 최종 표기는 확인 후 기재합니다. 현재 공개 약력은 아래 Brabners 공식 프로필에서 확인해 주세요.</p>
        <h2>주요 활동</h2>
        <ul>
          <li>영국 법률·세무 칼럼 집필 (Brabners Insights, Korea Weekly)</li>
          <li>한국 기업 대상 강연과 세미나 (KOCHAM 강연 등)</li>
          <li>저서 『어번던스 코드』 (2026)</li>
        </ul>
        <h2>링크</h2>
        <ul>
          <li><Ext href={B + "/people/euri-yoon"}>Brabners 프로필</Ext></li>
          <li><Ext href="https://uk.linkedin.com/in/euri-yoon-bba2b740">LinkedIn</Ext></li>
          <li><Ext href="https://www.instagram.com/euriyoon/">Instagram</Ext></li>
          <li><Ext href="https://www.youtube.com/@solicitoreuriyoon9135">YouTube</Ext></li>
        </ul>
      </article>
    </Wrap>
  );
}
