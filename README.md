# kwang0923.github.io

SolidJS 2 + Vite + Three.js 기반 클라우드·DevOps·인프라 엔지니어 포트폴리오입니다.

## 개발

Node.js 24 권장.

```bash
npm ci
npm run dev
```

## 프로덕션 빌드

```bash
npm run build
npm run preview
```

- Three.js 토폴로지는 동적으로 로드되며 WebGL 미지원 환경에서는 정적 시각화가 표시됩니다.
- 모션 컨트롤과 prefers-reduced-motion으로 애니메이션을 끌 수 있습니다.
- 기술 스택 및 프로젝트, 모드 선택은 SolidJS 상태로 관리합니다.
- 프로젝트의 설계·운영 항목은 학습용 예시입니다. Pages 배포 파이프라인은 이 저장소의 실제 구성입니다.

## 배포

PR에서는 빌드 검증만 실행합니다. `main`에 push하거나 main에서 수동 실행하면 `.github/workflows/dist.yml`이 `dist/`를 GitHub Pages로 배포합니다.
**Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택하세요.

## 샘플 이미지 출처

Unsplash License의 무료 사진을 WebP로 최적화하여 포함했습니다.
- [Data Servers](https://unsplash.com/photos/server-racks-in-data-center-klWUhr-wPJ8)
- [Jakub Żerdzicki](https://unsplash.com/photos/computer-screen-displaying-lines-of-code-n3ba57RKVNs)
- [Eric Stoynov](https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo)
