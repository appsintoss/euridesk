import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { ACTIVITY_NOTICE, COLUMNS, DISCLAIMER_EN, DISCLAIMER_KO, ENTRY, FAQ, KOREA_DESK, KOREA_ENTRY, PRACTICE_AREAS, PROFILE_SLOTS, SITE_URL, SPEAKER_ACTIVITY, SPEAKING_TOPICS, TOOLS, languageAlternates } from "../src/lib/content";
import { salary, sdltNonResidential } from "../src/lib/calc";
import { AS_OF_LABEL, QUESTIONS, GRADES, COSTS, FLAG_DISPLAY_ORDER } from "../src/features/uk-entry-check/data";

// Build-time utility only: static public assets require no runtime server.
const paths = readdirSync("src/routes")
  .filter((file) => /\.tsx?$/.test(file) && file !== "__root.tsx")
  .flatMap((file) => {
    const source = readFileSync(`src/routes/${file}`, "utf8");
    const id = source.match(/createFileRoute\("([^"]+)"\)/)?.[1];
    if (!id || /[$_]|^\/api\//.test(id) || /noindex/.test(source)) return [];
    return [id === "/" ? "/" : id.replace(/\/$/, "")];
  });
const unique = [...new Set(paths)].sort();
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${unique.map((path) => `  <url><loc>${SITE_URL}${path}</loc>${languageAlternates(path).map(([lang, alternate]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${alternate}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`;
writeFileSync("public/sitemap.xml", xml);

const money = (value: number) => `£${value.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`;
const gross = salary(60000);
const sdlt = sdltNonResidential(1000000);
const markdown = [
  "# 윤유리 | 영국 변호사 · 한영 국제 법률·세무",
  "",
  "> 윤유리(Euri Yoon)는 영국 로펌 Brabners의 Solicitor·Tax Partner로, 한영 국제 비즈니스 법률·세무를 한국어와 영어로 지원합니다.",
  "",
  "이 사이트는 한국어 중심의 일반 정보 제공 사이트입니다. 계산 도구는 브라우저에서만 실행됩니다. 영국 진출 준비도 진단은 답변과 진행 상황을 이용자의 기기에만 저장합니다. 칼럼은 Brabners 세무 가이드 초안(Proposed Draft)이며 공식 자문을 대체하지 않습니다. 아래는 자바스크립트 없이 읽을 수 있는 핵심 정보입니다.",
  "",
  "## 사이트 소개 · 전문 분야",
  "",
  "- [홈](/): 한국과 영국을 연결하는 국제 비즈니스 법률·세무 정보. " + ACTIVITY_NOTICE + ".",
  "- [윤유리 소개](/about): Brabners 세무 파트너·영국 변호사. 영국 진출(법인·지사·JV), 국제 세무와 주재원·글로벌 모빌리티, 부동산(SDLT·VAT)·상속·증여, 기업 인수·세무 실사, HMRC 조사와 분쟁을 다룹니다. Brabners Insights·Korea Weekly 칼럼 집필 및 한국 기업 대상 강연 활동.",
  `- [Brabners 공식 프로필](https://www.brabners.com/people/euri-yoon): 윤유리의 공식 약력과 전문 분야 확인.`,
  `- 자격·직함·등록 정보 슬롯: ${PROFILE_SLOTS.join("; ")}.`,
  ...PRACTICE_AREAS.map((area) => `- [${area.title}](${area.to}): ${area.summary}. [확인 후 기재: 상세 업무 범위].`),
  "",
  "## English pages · Korea entry overview",
  "",
  "- [Euri Yoon](/en): Brabners’ official profile identifies Euri as a Partner in its corporate team, a Solicitor and an expert in English tax law, leading Korea Desk. Exact credential wording and service scope: [To be confirmed].",
  "- [Korea entry checklist](/en/korea-entry-checklist): Introductory planning topics for UK and global businesses; not Korean-law advice or a complete compliance checklist.",
  ...KOREA_ENTRY.map(([title, detail]) => `- ${title}: ${detail}`),
  "- Applicable thresholds, deadlines, fees, sector-specific requirements and local advisory scope: [To be confirmed].",
  "",
  "## 칼럼 2편 요약",
  "",
  `- [${COLUMNS.residency.t}](${COLUMNS.residency.to}): ${COLUMNS.residency.ans} SRT는 자동 해외 테스트 → 자동 영국 테스트 → 연결고리 테스트 순서로 검토합니다. 원칙적으로 자정에 영국에 있으면 체류일로 계산합니다. 양국 거주자로 판단되는 경우 한영 조세조약을 검토합니다. 2025년 4월 6일부터 non-dom 제도가 폐지되고 FIG 제도가 적용되므로 개별 요건 확인이 필요합니다. ${COLUMNS.residency.ap}.`,
  `- [${COLUMNS.sdlt.t}](${COLUMNS.sdlt.to}): ${COLUMNS.sdlt.ans} £1,000,000 매입 예시: £150,000 × 0% + £100,000 × 2% + £750,000 × 5% = £39,500. 매입 법인 구조, VAT, 임대 수익 과세와 혼합용 여부를 함께 검토합니다. 스코틀랜드·웨일스는 별도 세목입니다. ${COLUMNS.sdlt.ap}.`,
  "",
  "## 도구 4개 · 공식과 계산 예시",
  "",
  `- [${TOOLS[0].t}](${TOOLS[0].to}): 2026/27 잉글랜드·웨일스·북아일랜드 연봉 간이 추정. 현재 도구 구현의 공식: G = max(0, 연봉), PA = max(0, 12,570 − max(0, (G − 100,000) / 2)), T = max(0, G − PA). 소득세 = 20% × min(T, 37,700) + 40% × max(0, min(T, 125,140) − 37,700) + 45% × max(0, T − 125,140). NI = 8% × max(0, min(G, 50,270) − 12,570) + 2% × max(0, G − 50,270). 연 실수령액 = G − 소득세 − NI; 월 실수령액 = 연 실수령액 / 12. 예: G = £60,000 → PA ${money(gross.pa)}, 소득세 ${money(gross.tax)}, NI ${money(gross.ni)}, 연 실수령액 ${money(gross.net)}, 월 ${money(gross.monthly)}. 이는 현재 간이 도구의 구현을 설명하며 확정 세액이 아닙니다. 연금·학자금 대출·세금 코드·스코틀랜드 세율은 미반영.`,
  `- [${TOOLS[1].t}](${TOOLS[1].to}): P = max(0, 매매가). SDLT = 2% × max(0, min(P, 250,000) − 150,000) + 5% × max(0, P − 250,000). 실효세율 = SDLT / P × 100(P = 0이면 0%). 예: P = £1,000,000 → SDLT ${money(sdlt.tax)}, 실효세율 ${sdlt.effective.toFixed(2)}%. 잉글랜드·북아일랜드 비주거용 매매 대상; 임대차·감면·주택 포함 거래의 별도 취급 미반영.`,
  `- [${TOOLS[2].t}](${TOOLS[2].to}): 최근 3개 세무연도 중 영국 거주 이력이 있으면 임계값 16일, 없으면 46일. 체류일 ≥ 183일이면 거주자 가능성이 높음; 체류일 < 임계값이면 비거주자 가능성; 나머지는 연결고리 테스트 필요. 예: 과거 거주 이력 없음 + 90일 체류 → 연결고리 테스트 필요; 이력 있음 + 15일 → 비거주자 가능성; 183일 → 거주자 가능성이 높음. SRT 전체와 예외·개인 사정은 미반영하므로 확정 판정이 아님.`,
  `- [${TOOLS[3].t}](${TOOLS[3].to}): 준비 완료 항목 수 / 전체 ${ENTRY.length}개; 미체크 항목을 추가 확인 사항으로 표시. 점검 항목: ${ENTRY.map(([text]) => text).join("; ")}. 예: 5개 완료 → 5 / 8, 나머지 3개 검토 필요. 모든 항목 완료도 법률·세무상 적합성을 보증하지 않음.`,
  "",
  "## 영국 진출 준비도 진단",
  "",
  `- [영국 진출 준비도 진단](/uk-entry-check): 다섯 문항으로 점수, 추천 법인 형태, 리스크와 실행 체크리스트를 정리합니다. 정보 제공용 진단이며 자문이나 결과 보장이 아닙니다. 기준일 ${AS_OF_LABEL}.`,
  ...QUESTIONS.map(q => `- ${q.title} 배점: ${q.options.map(o => `${o.id} ${o.points}점`).join(" / ")}.`),
  `- 점수는 다섯 문항 배점의 합입니다. 75점 이상 ${GRADES.A.name}, 50~74점 ${GRADES.B.name}, 0~49점 ${GRADES.C.name}. 상한 플래그 F1·F2·F4가 있으면 A등급을 B등급으로 제한하며 점수는 유지합니다.`,
  `- 리스크 표시 순서: ${FLAG_DISPLAY_ORDER.join(" → ")}. 최대 4장, 3장 미만이면 공통 카드로 채웁니다.`,
  ...COSTS.map(c => `- ${c.item}: ${c.amount}. ${c.kind}. 기준일 ${AS_OF_LABEL}.`),
  "- 예약 및 개인정보 처리 안내 주소는 확인 중입니다. 결과는 PDF로 저장할 수 있으며 현재 담당자에게 자동 전달되지 않습니다.",
  "",
  "## 자주 묻는 질문",
  "",
  ...FAQ.map(([question, answer]) => `- [${question}](/faq): ${answer}`),
  "",
  "## 기관·VC·기업 강연 주제",
  "",
  `- [연사 프로필 · 주요 활동](/speaking): 윤유리 영국 변호사·Brabners 세무 파트너. ${SPEAKER_ACTIVITY}.`,
  ...SPEAKING_TOPICS.map((topic) => `- [주제 ${topic.id}: ${topic.title}](/speaking): 권장 시간 ${topic.minutes}분; 추천 대상 ${topic.audience}. 핵심 내용: ${topic.points.join(" / ")}`),
  `- [강연·세미나 섭외 문의](${KOREA_DESK}): 주제·대상·일정·진행 방식 문의는 Brabners Korea Desk 공식 안내 경로를 이용합니다.`,
  "",
  "## 법적 고지 · 공식 상담",
  "",
  DISCLAIMER_KO,
  "",
  DISCLAIMER_EN,
  "",
  `- [Brabners Korea Desk](${KOREA_DESK}): 모든 개별 법률·세무 상담 및 강연 섭외 공식 안내 경로.`,
  "- [문의 안내](/contact): 공식 문의 경로 안내.",
  "",
  "## 전체 공개 페이지",
  "",
  ...unique.map((path) => `- [${path}](${path}): 공개 페이지.`),
  "",
  "## Optional",
  "",
  "- [HMRC Statutory Residence Test 안내](https://www.gov.uk/government/publications/rdr3-statutory-residence-test-srt): SRT 공식 지침.",
  "- [GOV.UK 비주거용·혼합용 SDLT 세율](https://www.gov.uk/stamp-duty-land-tax/nonresidential-and-mixed-rates): 공식 세율과 적용 범위.",
  "",
].join("\n");
writeFileSync("public/llms.txt", markdown);
console.log(`Generated static AI files for ${unique.length} public pages.`);