import { createFileRoute, Link } from "@tanstack/react-router";
import { Article, T } from "@/components/Article";
import { COLUMNS } from "@/lib/content";
import { articleHead } from "@/lib/articleLd";

const c = COLUMNS.sdlt;
export const Route = createFileRoute("/insights/uk-commercial-property-sdlt")({
  head: () => articleHead(c),
  component: Page,
});

function Page() {
  return (
    <Article c={c} cta={{ text: "상업용 매매는 법인 매입 구조, VAT 부과 여부, 부속 주거 여부에 따라 세액이 크게 달라집니다.", label: "영국 부동산 매입 법률·세무 실사 문의하기 → Brabners Korea Desk" }}>
      <h2>상업용 부동산 SDLT 세율은?</h2>
      <T><thead><tr><th>매매가 구간</th><th>세율</th></tr></thead><tbody>
        <tr><td>£150,000 이하</td><td>0%</td></tr><tr><td>£150,001 ~ £250,000</td><td>2%</td></tr><tr><td>£250,000 초과분</td><td>5%</td></tr>
      </tbody></T>
      <h2>계산 예시: £1,000,000 상가를 살 때</h2>
      <T><thead><tr><th>구간</th><th>과세 금액</th><th>세액</th></tr></thead><tbody>
        <tr><td>0 ~ £150,000</td><td>£150,000</td><td>£0</td></tr>
        <tr><td>£150,000 ~ £250,000</td><td>£100,000</td><td>£2,000</td></tr>
        <tr><td>£250,000 초과분</td><td>£750,000</td><td>£37,500</td></tr>
        <tr><th>합계</th><th></th><th>£39,500</th></tr>
      </tbody></T>
      <h2>어떤 경우에 세율이 달라지나요?</h2>
      <p>주택이 포함된 거래는 주거용 세율과 추가 주택 할증 등이 적용될 수 있고, 임대차(리스)는 임대료 현재가치 기준으로 별도 계산합니다. 스코틀랜드와 웨일스는 다른 세목이 적용됩니다.</p>
      <h2>한국 투자자가 확인할 사항</h2>
      <p>매입 법인의 구조, 부가가치세(VAT) 처리, 인수 후 임대 수익에 대한 영국 과세를 함께 검토해야 합니다. 금액을 직접 넣어 보려면 <Link to="/tools/sdlt/">SDLT 계산기</Link>를 이용하세요.</p>
    </Article>
  );
}
