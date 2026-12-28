# 김경수 — 게임 클라이언트 포트폴리오 (GitHub Pages)

Unreal Engine 5 / C++ 게임 클라이언트 개발자 김경수의 브로셔형 원페이지 포트폴리오입니다.
별도의 빌드 도구 없이 정적 HTML/CSS/JS와 인라인 SVG 다이어그램으로 구성되어 있으며, 로컬 Git 초기화와 초기 커밋까지 완료되어 있습니다.

## GitHub Pages 최초 배포 방법 (2단계)

1. GitHub에서 새 저장소를 생성합니다: https://github.com/new
   - **Repository name**: `gyeongsookim.github.io` (정확히 일치해야 루트 도메인으로 연결됩니다)
   - **Visibility**: `Public`
   - **Add a README / .gitignore / license**: 체크 해제 (빈 저장소로 생성)
2. 아래 명령어 또는 상위 `resume-source/deploy_portfolio.ps1` 스크립트를 실행합니다:
   ```powershell
   git -C "C:\이력서, 포폴\portfolio-site" push -u origin main
   ```
3. 약 1~2분 뒤 `https://gyeongsookim.github.io` 접속을 확인합니다.
   - 만약 404가 지속되면 저장소 **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)` → Save**를 확인하세요.

## 추후 내용 수정 후 재배포

파일 수정 뒤 아래 스크립트만 실행하면 자동 커밋 + 푸시됩니다:
```powershell
powershell -ExecutionPolicy Bypass -File "C:\이력서, 포폴\resume-source\deploy_portfolio.ps1"
```
