# pubble_client

## 스택

- React 19 + TypeScript 6 + Tailwind CSS v4 (Vite 8, `@tailwindcss/vite`)
- React Router 7, TanStack Query 5, Zustand 5, axios, MSW
- Tailwind 설정은 `tailwind.config` 없이 CSS의 `@theme`로 한다

## 명령어

- `npm run dev`: 개발 서버
- `npm run build`: 타입 체크 + 빌드
- `npm run lint`: ESLint
- `npm run format`: Prettier (저장소 전체를 수정한다)

브랜치와 커밋 규칙은 `README.md`를 따른다.

## 폴더

- `src/app/layouts/`: 공통 레이아웃 (헤더, 사이드바 등)
- `src/app/router.tsx`: 라우트 정의
- `src/app/providers.tsx`: 프로바이더
- `src/pages/`: 라우트 단위 페이지, 조립만 담당
- `src/features/`: 기능별 묶음 (`src/features/기능명/components/` 등). 한 기능에서만 쓰는 컴포넌트, 훅, 타입은 여기에 둔다
- `src/shared/components/`: 공용 UI
- `src/shared/hooks/`: 공용 훅
- `src/shared/lib/`: 라이브러리 설정
- `src/shared/utils/`: 공용 함수
- `src/shared/types/`: 여러 기능에서 쓰는 타입
- `src/mocks/`: MSW 핸들러와 목 데이터
- `src/assets/`: 아이콘(`src/assets/icons/`의 SVG), 이미지
- `src/styles/theme.css`: 디자인 토큰

import는 `@/` 별칭(`src/`)을 사용한다.

## 스타일

- 색상, 텍스트 스타일, 그림자는 `src/styles/theme.css`의 토큰만 사용한다.
- hex 값이나 px 값을 클래스에 직접 쓰지 않는다 (예: `bg-[#B8EBE6]` 금지).
- 피그마 스타일이 `theme.css`에 없으면 스타일 이름을 kebab-case로 바꿔 추가한 뒤 사용한다.
- 토큰을 추가하기 전에 같은 값의 토큰이 이미 있는지 확인한다.

| 피그마 스타일      | `theme.css` 토큰                                                         | 클래스                     |
| ------------------ | ------------------------------------------------------------------------ | -------------------------- |
| `Color/Main/Main1` | `--color-main-1`                                                         | `bg-main-1`, `text-main-1` |
| `Body1`            | `--text-body1`, `--text-body1--line-height`, `--text-body1--font-weight` | `text-body1`               |
| 그림자             | `--shadow-*`                                                             | `shadow-*`                 |

클래스 조합은 `@/shared/utils/cn`의 `cn()`을 사용한다. 기본 `twMerge`는 커스텀 텍스트 스타일과 그림자를 색상으로 인식해 `cn('text-body1 text-main-1')`에서 `text-body1`을 지운다. `--text-*`나 `--shadow-*` 토큰을 추가할 때는 `cn.ts`에서 `extendTailwindMerge`의 `extend.theme.text`, `extend.theme.shadow`에도 이름을 등록한다.

## 컴포넌트

- 피그마 컴포넌트의 variant는 props로 매핑한다.
- 아이콘은 SVG 파일로 `src/assets/icons/`에 저장해서 사용한다.
- 컴포넌트 확인용 테스트 페이지는 `/test` 라우트(`src/pages/TestPage.tsx`)에 둔다.
- 코드에 주석을 달지 않는다.
