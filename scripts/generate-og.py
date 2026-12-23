#!/usr/bin/env python3
"""Generate 1200x630 Open Graph images (default + per-column) and the profile image.

Usage: LD_LIBRARY_PATH=... python3 scripts/generate-og.py
Requires: playwright (chromium) and a Korean font installed on the system
(Noto Sans CJK KR / Noto Serif CJK KR).
"""
import base64
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
OUT.mkdir(parents=True, exist_ok=True)


def data_uri(path: Path, mime: str) -> str:
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


PORTRAIT = data_uri(ROOT / "src" / "assets" / "euri-yoon.webp", "image/webp")

BASE_CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
html,body { width:1200px; height:630px; }
body {
  font-family: "Noto Sans CJK KR", "Noto Sans KR", sans-serif;
  color:#fff; background:#0e1628; position:relative; overflow:hidden;
}
.bg { position:absolute; inset:0;
  background:
    radial-gradient(70% 90% at 88% 10%, rgba(72,96,160,.55) 0%, transparent 60%),
    linear-gradient(140deg, #16233d 0%, #0e1628 55%, #0a1120 100%);
}
.lines { position:absolute; right:-60px; top:-40px; width:640px; height:460px; opacity:.22; }
.wrap { position:absolute; inset:0; padding:66px 72px; display:flex; flex-direction:column; justify-content:space-between; }
.eyebrow { font-size:21px; font-weight:700; letter-spacing:.22em; text-transform:uppercase; color:oklch(85% .08 85); }
h1 { font-family:"Noto Serif CJK KR","Noto Serif KR",serif; font-weight:700; color:#fff; text-wrap:balance; word-break:keep-all; }
.foot { display:flex; align-items:center; justify-content:space-between; font-size:20px; color:rgba(255,255,255,.72); }
.goldbar { width:56px; height:4px; border-radius:999px; background:oklch(85% .08 85); }
"""


def default_html() -> str:
    return f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{BASE_CSS}
.photo {{ position:absolute; right:0; top:0; width:560px; height:630px; overflow:hidden; }}
.photo img {{ width:100%; height:100%; object-fit:cover; object-position:50% 12%; }}
.photo::after {{ content:""; position:absolute; inset:0;
  background:linear-gradient(90deg, #0e1628 0%, rgba(14,22,40,.72) 22%, rgba(14,22,40,.08) 62%, rgba(14,22,40,.25) 100%); }}
.name {{ font-family:"Noto Serif CJK KR","Noto Serif KR",serif; font-size:104px; font-weight:700; line-height:1.1; }}
.role {{ margin-top:18px; font-size:36px; font-weight:600; color:#fff; }}
.role small {{ display:block; margin-top:10px; font-size:24px; font-weight:400; color:rgba(255,255,255,.78); }}
</style></head><body>
<div class="bg"></div>
<svg class="lines" viewBox="0 0 600 420" fill="none"><g stroke="#f3eee6" stroke-width="1.1">
<path d="M-40 420 C 140 290 400 260 640 60"/><path d="M40 420 C 200 310 450 280 660 90"/><path d="M120 440 C 260 350 500 310 700 140"/></g></svg>
<div class="photo"><img src="{PORTRAIT}" alt=""></div>
<div class="wrap">
  <div class="eyebrow">Brabners · Solicitor · Korea Desk</div>
  <div style="max-width:700px">
    <div class="goldbar" style="margin-bottom:26px"></div>
    <div class="name">윤유리</div>
    <div class="role">영국 변호사 · Brabners Korea Desk<small>Euri Yoon · Solicitor, Tax Partner</small></div>
  </div>
  <div class="foot"><span>한국과 영국을 잇는 법률·세무 파트너</span><span>appsintoss.github.io/euridesk</span></div>
</div></body></html>"""


def column_html(eyebrow: str, title: str) -> str:
    return f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{BASE_CSS}
h1 {{ font-size:64px; line-height:1.34; max-width:960px; }}
.tag {{ display:inline-flex; padding:10px 22px; border-radius:999px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.22); font-size:22px; font-weight:600; }}
.author {{ display:flex; align-items:center; gap:16px; }}
.author img {{ width:56px; height:56px; border-radius:999px; object-fit:cover; object-position:50% 18%; border:1px solid rgba(255,255,255,.3); }}
</style></head><body>
<div class="bg"></div>
<svg class="lines" viewBox="0 0 600 420" fill="none"><g stroke="#f3eee6" stroke-width="1.1">
<path d="M-40 420 C 140 290 400 260 640 60"/><path d="M40 420 C 200 310 450 280 660 90"/></g></svg>
<div class="wrap">
  <div style="display:flex; align-items:center; gap:18px"><div class="eyebrow">Insights</div><span class="tag">{eyebrow}</span></div>
  <div>
    <div class="goldbar" style="margin-bottom:24px"></div>
    <h1>{title}</h1>
  </div>
  <div class="foot">
    <div class="author"><img src="{PORTRAIT}" alt=""><div><div style="color:#fff;font-size:22px;font-weight:600">윤유리 Solicitor, Brabners</div><div style="font-size:18px">Brabners Korea Desk · 2026/27 기준</div></div></div>
    <span>appsintoss.github.io/euridesk</span>
  </div>
</div></body></html>"""


def main() -> None:
    jobs = [
        ("default.jpg", default_html()),
        ("residency.jpg", column_html("주재원 · 글로벌 모빌리티", "영국 주재원은 영국에서 세금을 내야 하나요?<br>세무 거주자 판단 기준")),
        ("sdlt.jpg", column_html("부동산 · 세금", "영국 상업용 부동산을 사면<br>SDLT는 얼마인가요?")),
    ]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        for name, html in jobs:
            page.set_content(html, wait_until="load")
            page.wait_for_timeout(150)
            page.screenshot(path=str(OUT / name), type="jpeg", quality=88)
            print("wrote", OUT / name)
        browser.close()
    # Person / author-box profile image (from the existing portrait asset)
    im = Image.open(ROOT / "src" / "assets" / "euri-yoon.webp").convert("RGB")
    im.save(OUT / "profile.jpg", "JPEG", quality=88, optimize=True)
    print("wrote", OUT / "profile.jpg", im.size)


if __name__ == "__main__":
    main()
