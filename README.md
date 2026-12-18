# 나의 낚시일지 (Fishing Log)

React(Vite), React Router, Supabase로 만든 낚시 조행기 기록 앱입니다.

## 주요 기능
- **홈 화면 (`/`)**: 앱 소개 및 목록/작성 페이지 이동
- **조행기 목록 (`/logs`)**: 저장된 조행기를 최신 날짜순으로 조회
- **조행기 작성 (`/logs/new`)**: 포인트 이름, 어종, 출조 날짜, 메모 등록
- **조행기 상세 (`/logs/:id`)**: 선택한 조행기의 메모 확인 및 삭제
- **조행기 수정 (`/logs/:id/edit`)**: 기존 내용 불러오기 및 수정 저장

## 사용 기술
- React (Vite)
- React Router (`react-router-dom`)
- Supabase (`@supabase/supabase-js`)

## 실행 방법
1. 패키지 설치: `npm install`
2. 환경변수 설정: 프로젝트 루트에 `.env` 파일 생성 후 아래 값 입력
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. 개발 서버 실행: `npm run dev`