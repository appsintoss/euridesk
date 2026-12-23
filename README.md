# Euri Desk

Build a bilingual-ready (Korean first) professional website for Euri Yoon, a UK Solicitor and Tax Partner at the law firm Brabners, who advises on UK–Korea cross-border legal and tax matters. Attached is an HTML reference of the approved draft. Match its structure, tone and calculators. Use Korean for all visible text unless noted.

1. 사이트 목적 & AI 인용(GEO) 최적화
- 영국과 한국을 연결하는 국제 비즈니스 법률·세무 전문가(Solicitor & Tax Partner, Brabners) 이미지 전달 및 공신력 있는 브랜딩.
- Perplexity, ChatGPT, Google AI 등에서 신뢰할 수 있는 출처로 인용되도록 구조화 데이터(Person, Article, FAQPage), 명확한 핵심 답변(Key Takeaway), 최신성 날짜 표기 완비.
- 방문자가 도구와 칼럼을 본 후 자연스럽게 자문 의뢰로 연결되는 마케팅 퍼널(Contextual CTA) 구축. 모든 법률·세무 자문 문의는 Brabners Korea Desk 공식 페이지 및 안내 경로로 연결.

2. 페이지 라우트 구조 (React Router, 실제 URL 경로)
- / (메인)
- /about (소개 및 주요 활동, 링크)
- /insights (칼럼 목록, Brabners 게시 글 링크, 미디어 링크)
- /insights/uk-tax-residency-for-korean-expats (칼럼 1: 주재원 세무 거주자 판단)
- /insights/uk-commercial-property-sdlt (칼럼 2: 상업용 부동산 SDLT)
- /faq (자주 묻는 질문 8종 아코디언)
- /tools (도구 목록)
- /tools/salary (영국 급여 실수령액 계산기)
- /tools/sdlt (상업용 부동산 SDLT 계산기)
- /tools/residency (세무 거주자 초기 점검)
- /tools/uk-entry-checklist (영국 진출 체크리스트)
- /contact (Brabners Korea Desk 연계 문의 페이지)

상단 메뉴: 소개, Insights, FAQ, Tools, Contact. 로고는 왼쪽에 "Euri Yoon" 아래 작은 글씨로 "Solicitor · Brabners".

3. 메인 페이지 신규 코너 및 구성
- 히어로: "Connecting Korea and the UK. Enabling International Business." / "한국과 영국을 잇는 법률·세무 전문성으로 기업과 개인의 국경 간 비즈니스를 지원하는 영국 변호사 윤유리입니다." 버튼 두 개: "전문 칼럼 보기"(/insights), "문의하기"(/contact)
- 최신 활동 & 세미나 소식 (Updates & Events) 섹션:
  * [다가오는 세미나] 2026년 12월 KOCHAM(재영한국경제인협회) 영국 세무 세미나 초청 강연 예정 — 영국 진출 한국 기업 대상 세법 개정안 및 주재원 세무 이슈 특강
  * [저서 출간] 저서 『어번던스 코드』(2026) 출간 및 북콘서트 소개
  * [로펌 소식] Brabners Korea Desk 한영 비즈니스 원스톱 솔루션
- 전문 분야 카드 4개: 영국 진출과 투자 / 국제 세무와 글로벌 모빌리티 / 부동산과 자산 / HMRC 대응
- 최근 칼럼 카드 3개 (칼럼 1, 칼럼 2, Brabners 글 "Cross-Border Executive Appointments" 외부 링크)
- 도구 카드 4개 (급여 계산기, SDLT 계산기, 거주자 점검, 진출 체크리스트)
- Brabners Korea Desk 소개와 바로가기 버튼

4. 디자인 및 스타일 규칙
- 영국 탑티어 로펌의 신뢰감을 주는 네이비(#14213D)와 화이트(#FFFFFF), 부드러운 배경(#F6F7F9), 정갈한 라인(#DCE1E9), 소프트 블루(#EAEFF7), 면책/경고(#FFF6DD / #6B5300).
- 타이포그래피: 제목 Noto Serif KR, 본문 Noto Sans KR.
- 카드는 8px radius, 1px border, 절제된 그림자.
- 모바일 반응형 완벽 대응 (표 가로 스크롤, 모바일 네비게이션 햄버거 메뉴), 다크 모드 지원.
- 불필요한 스톡 사진 없이 텍스트와 타이포그래피 중심의 정갈한 로펌 스타일.

5. 소개 페이지 (/about)
- 윤유리 Solicitor. 영국 로펌 Brabners의 세무(Tax) 파트너. 한국과 영국을 잇는 국제 비즈니스 법률·세무를 다룬다.
- 주요 활동: 영국 법률·세무 칼럼 집필(Brabners Insights, Korea Weekly), 한국 기업 대상 강연과 세미나(KOCHAM 강연 등), 저서 『어번던스 코드』(2026).
- 링크: Brabners 프로필, LinkedIn, Instagram (모두 새 탭 링크).

6. 칼럼 페이지 공통 구조 및 내용 (첨부 HTML 텍스트 완벽 매칭)
- 빵부스러기(Breadcrumb): Insights / 분류
- 질문형 H1 제목
- 메타: 작성자(윤유리 Solicitor, Brabners), 게시일, 업데이트일, 적용 기준(예: 2026/27 세무연도, 잉글랜드·북아일랜드)
- 검토용 초안 뱃지: SRA 규정을 감안해 'Brabners 세무 가이드 초안 (Proposed Draft)' 뱃지 표시
- '핵심 답변' 박스 (2~3문장 완결형 요약)
- 표와 질문형 소제목 본문
- 칼럼별 FAQ 아코디언 3개
- 공식 출처 링크
- 면책 안내 박스: 국문 및 영문("This tool provides an indicative estimate for general information purposes only...")
- SEO: JSON-LD Article, FAQPage 구조화 데이터 포함

7. FAQ (/faq)
- 첨부 HTML에 있는 8개 질문과 답변 완벽 구현 (아코디언 형태).

8. 도구 4종 및 마케팅 CTA 퍼널 (Contextual Action)
- 모든 도구는 클라이언트 사이드 연산 (서버 저장 없음).
- 급여 계산기, SDLT 계산기, 거주자 점검, 영국 진출 체크리스트는 첨부된 HTML의 계산 공식, 입력 필드, 단위(£), 결과 로직을 정확히 구현.
- 각 도구 결과 하단에 단순 면책조항만 두지 않고, 맥락에 맞춘 자문 연계 CTA 카드 배치:
  * 거주자 점검: "183일 기준 외에도 가족·주거·과거 체류 이력에 따라 한영 이중과세 리스크가 발생할 수 있습니다. [주재원 파견 전 세무 리스크 사전 검토 문의하기 → Brabners Korea Desk]"
  * SDLT: "상업용 매매는 법인 매입 구조, VAT 부과 여부, 부속 주거 여부에 따라 세액이 크게 달라집니다. [영국 부동산 매입 법률·세무 실사 문의하기 → Brabners Korea Desk]"
  * 체크리스트: "체크하지 못한 항목이 있으신가요? [Korea Desk 원스톱 사전 상담 받기]"
  * 급여 계산기: "영국 주재원 급여 패키지 및 PAYE 세무 자문이 필요하신가요? [Brabners Korea Desk 상담 문의]"
- 국문 및 영문 법적 면책 조항 명시 ("This tool provides an indicative estimate for general information purposes only. It does not constitute legal or tax advice...").

9. 하단 및 공통
- 푸터: "본 사이트의 내용은 일반적인 정보 제공 목적이며 법률·세무 자문이 아닙니다. 개별 사안은 전문가와 상담하세요."
- 모든 외부 링크는 새 탭(target="_blank", rel="noopener")으로 열기.
- 로그인, 회원가입, DB 없이 정적 라우팅으로 빠르고 가볍게 구현.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://appsintoss.github.io/euridesk/

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a4163377-b1e0-49a1-a966-ad3d0a0d6c25).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
