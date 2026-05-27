# 주간회의록 (WeeklyNote)

모바일에서 쓰기 좋은 **주간 회의록** 웹앱입니다. 안건을 추가·수정하고, 지난 회의록을 조회하며, 삭제한 안건은 휴지통에서 복원할 수 있습니다.

🔗 **저장소:** [github.com/JongmPark/WeeklyNote](https://github.com/JongmPark/WeeklyNote)

## 주요 기능

- **회의록 작성** — 이번 주 안건(제목, 메모, 데드라인, 담당자) 추가 및 수정
- **지난 회의록** — 주차별 회의록 목록 및 상세 보기
- **휴지통** — 삭제한 안건 보관, 복원, 완전 삭제
- **로컬 저장** — `localStorage`에 데이터 자동 저장
- **PWA** — 홈 화면에 추가해 앱처럼 사용 가능

## 화면 구성

| 화면 | 설명 |
|------|------|
| 메인 | 회의록작성 / 지난회의록 진입 카드 |
| 회의록 작성 | 이번 주 안건 관리 |
| 지난 회의록 | 과거 회의 목록 |
| 휴지통 | 삭제된 안건 관리 |

## 로컬에서 실행

```bash
cd weekly-note
python3 -m http.server 8000
```

브라우저에서 [http://localhost:8000](http://localhost:8000) 을 엽니다.

> `file://`로 직접 열면 Service Worker 등 일부 기능이 동작하지 않을 수 있습니다.

## GitHub Pages로 배포 (선택)

1. GitHub 저장소 → **Settings** → **Pages**
2. **Source:** Deploy from a branch
3. **Branch:** `main` / **Folder:** `/ (root)`
4. 저장 후 `https://jongmpark.github.io/WeeklyNote/` 형태의 URL로 접속

## 기술 스택

- HTML / CSS / JavaScript (바닐라, 단일 `index.html`)
- `localStorage` 데이터 저장
- Web App Manifest + Service Worker (PWA)

## 파일 구조

```
├── index.html      # 앱 본체
├── manifest.json   # PWA 매니페스트
├── sw.js           # Service Worker
├── icon.svg        # 앱 아이콘
└── README.md
```

## 라이선스

개인 프로젝트 — 자유롭게 사용·수정 가능합니다.
