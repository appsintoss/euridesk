import { createFileRoute, Link } from "@tanstack/react-router";
import { Article, T } from "@/components/Article";
import { COLUMNS } from "@/lib/content";
import { articleHead } from "@/lib/articleLd";

const c = COLUMNS.residency;
export const Route = createFileRoute("/insights/uk-tax-residency-for-korean-expats")({
  head: () => articleHead(c),
  component: Page,
});

function Page() {
  return (
    <Article c={c} cta={{ text: "183일 기준 외에도 가족·주거·과거 체류 이력에 따라 한영 이중과세 리스크가 발생할 수 있습니다.", label: "주재원 파견 전 세무 리스크 사전 검토 문의하기 → Brabners Korea Desk" }}>
      <h2>영국 세무 거주자는 어떻게 판단하나요?</h2>
      <p>SRT는 아래 순서로 따집니다. 앞 단계에서 결론이 나면 다음 단계는 보지 않습니다.</p>
      <T><thead><tr><th>단계</th><th>내용</th><th>결과</th></tr></thead><tbody>
        <tr><td>1. 자동 해외 테스트</td><td>영국 체류일이 매우 짧거나 해외 상근 근무 등에 해당하는지 확인</td><td>해당하면 비거주자</td></tr>
        <tr><td>2. 자동 영국 테스트</td><td>영국 체류 183일 이상, 영국 주거, 영국 상근 근무 등</td><td>해당하면 거주자</td></tr>
        <tr><td>3. 연결고리(ties) 테스트</td><td>가족, 주거, 근무, 체류일 수, 과거 체류 이력을 종합</td><td>체류일과 연결고리 수에 따라 판정</td></tr>
      </tbody></T>
      <h2>체류일은 어떻게 세나요?</h2>
      <p>원칙적으로 해당 날 자정에 영국에 있었다면 하루로 셉니다. 예외 규정이 있으므로 출입국 기록을 세무연도 기준으로 정리해 두는 것이 좋습니다.</p>
      <h2>거주자가 되면 무엇이 달라지나요?</h2>
      <p>거주자는 영국 밖에서 번 소득에 대해서도 영국 과세 대상이 될 수 있습니다. 2025년 4월 6일부터 기존 non-dom 제도가 폐지되고, 영국에 새로 오는 사람 등에게 일정 기간 해외 소득·이득을 면제하는 FIG 제도가 적용됩니다. 적용 요건은 개별 확인이 필요합니다.</p>
      <h2>한국과 영국에서 동시에 거주자로 보면 어떻게 되나요?</h2>
      <p>두 나라 모두 거주자로 보는 경우 한영 조세조약의 거주지 판정 규정에 따라 어느 나라 거주자로 볼지 정해질 수 있습니다. 이중과세를 줄이는 방법도 소득 종류별로 다릅니다.</p>
      <h2>고용주가 확인할 사항</h2>
      <p>주재원의 영국 근무 소득에 대한 PAYE 처리와 신고 여부, 파견 기간과 세무연도의 겹침을 파견 전에 검토해야 합니다. 자세한 내용은 <Link to="/tools/residency/">거주자 초기 점검</Link>으로 먼저 확인해 보세요.</p>
    </Article>
  );
}
