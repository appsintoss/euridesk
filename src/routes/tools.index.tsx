import { createFileRoute, Link } from "@tanstack/react-router";
import { Wrap, Section, grid, cardLink } from "@/components/site";
import { TOOLS, pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/")({
  head: () => pageHead("Tools | 영국 세무 계산기·점검 도구 – 윤유리", "영국 급여 실수령액, 상업용 부동산 SDLT, 세무 거주자 초기 점검, 영국 진출 체크리스트를 무료로 이용하세요.", "/tools"),
  component: () => (
    <Wrap>
      <Section title="Tools" lead="영국 세무와 진출 준비를 스스로 점검해 보세요. 입력값은 브라우저에서만 계산되며 저장되지 않습니다.">
        <div className={grid}>
          {TOOLS.map((t) => <Link key={t.to} to={t.to} className={cardLink}><h3 className="mb-1 text-base font-semibold">{t.t}</h3><p className="text-sm text-muted-foreground">{t.d}</p></Link>)}
        </div>
      </Section>
    </Wrap>
  ),
});
