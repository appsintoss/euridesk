import { createFileRoute } from "@tanstack/react-router";
import { Wrap, Ext } from "@/components/site";
import { B, LAWYER, PROFILE_URL, YOUTUBE, PRACTICE_AREAS, EXTRA_AREAS, EXTRA_AREAS_OTHER, TRUST_MEDIA, pageHead } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => pageHead("소개 | 윤유리 · Brabners 세무 파트너, 코리아데스크 헤드", "영국 로펌 Brabners의 세무 파트너(Tax Partner), 코리아데스크 헤드 윤유리. 칼럼 집필, KOCHAM 강연, 한영 국제 비즈니스 법률·세무 자문.", "/about"),
  component: About,
});

function About() {
  const memberships = TRUST_MEDIA.filter((m) => m.relation === "소속").map((m) => m.name);
  return (
    <Wrap narrow>
      <article className="prose-law py-10 md:py-14">
        <h1 className="mb-1 text-4xl font-bold">윤유리</h1>
        <p className="mb-4 font-serif text-lg text-muted-foreground">{LAWYER.titleEn} · Brabners</p>
        <p>영국 로펌 Brabners의 {LAWYER.team} 팀에서 세무 파트너(Tax Partner), 코리아데스크(Korea Desk) 헤드로 일하며, 한국과 영국을 잇는 국제 비즈니스 법률·세무를 다룹니다. 한국어와 영어로 한국 기업, 주재원, 한영 양국에 연결된 개인을 지원합니다.</p>
        <p>{LAWYER.titleShort} · {LAWYER.credentials}</p>
        <p>공식 등록 정보와 직함·전문 분야의 표기는 <Ext href={PROFILE_URL}>Brabners 공식 프로필</Ext>에서 확인할 수 있습니다. SRA 번호: <Ext href={LAWYER.sraUrl}>{LAWYER.sraId}</Ext></p>
        <h2>전문 분야</h2>
        <ul>
          {PRACTICE_AREAS.map((area) => (
            <li key={area.title}><strong>{area.title}</strong>{area.examples ? ` — ${area.examples}` : ""}</li>
          ))}
          <li>{EXTRA_AREAS.join(", ")}</li>
          <li>{EXTRA_AREAS_OTHER}</li>
        </ul>
        <h2>소속</h2>
        <ul>
          {memberships.map((name) => <li key={name}>{name}</li>)}
        </ul>
        <h2>주요 활동</h2>
        <ul>
          <li>영국 법률·세무 칼럼 집필 (Brabners Insights, Korea Weekly)</li>
          <li>한국 기업 대상 강연과 세미나 (KOCHAM 강연 등)</li>
        </ul>
        <h2>링크</h2>
        <ul>
          <li><Ext href={B + "/people/euri-yoon"}>Brabners 프로필</Ext></li>
          <li><Ext href="https://uk.linkedin.com/in/euri-yoon-bba2b740">LinkedIn</Ext></li>
          <li><Ext href="https://www.instagram.com/euriyoon/">Instagram</Ext></li>
          <li><Ext href={YOUTUBE}>YouTube</Ext></li>
        </ul>
      </article>
    </Wrap>
  );
}
