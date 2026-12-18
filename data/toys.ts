import desktopPetBuild from "./desktop-pet.build.json";

export type Feature = { title: string; items: string[] };

export type Toy = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  version: string;
  released: string;
  platform: string;
  requirements: string[];
  icon: string;
  poster: string;
  video?: string;
  screenshots: { src: string; caption: string }[];
  tags: string[];
  download: { url: string; filename: string; size: number; sha256: string };
  features: Feature[];
  shortcuts?: { keys: string; action: string }[];
  privacy: string[];
  uninstall: string[];
};

/** 새 장난감은 이 목록에 하나 더 넣으면 홈과 상세 페이지가 함께 생겨요. */
export const toys: Toy[] = [
  {
    slug: "desktop-pet",
    name: "데스크톱 펫",
    tagline: "바탕화면에 사는 작은 친구들 + 일 잘하는 비서",
    description:
      "치이카와·공룡·자동차·로봇 등 8그룹 119명의 친구들이 바탕화면 위를 걷고, 창을 타고, 함께 지내며 쑥쑥 자라요. " +
      "바탕화면 포스트잇(할 일·메모 양방향 연동), 멀티 모니터 이동·화면 분할, 오프라인 펫 챗봇·로컬 AI(Ollama/LM Studio), " +
      "한글 OCR 화면 캡처, 뽀모도로까지 설치 없이 파일 하나로 바로 쓸 수 있어요 (30회 무료 체험).",
    version: desktopPetBuild.built.replaceAll("-", "."),
    released: desktopPetBuild.built,
    platform: "Windows",
    requirements: ["Windows 10 / 11 (64비트)", "설치 필요 없음 (exe 하나)", "디스크 약 110MB", "30회 무료 체험"],
    icon: "/toys/desktop-pet/icon.png",
    poster: "/toys/desktop-pet/poster.webp",
    video: "/toys/desktop-pet/promo.mp4",
    screenshots: desktopPetBuild.screenshots,
    tags: ["캐릭터", "바탕화면", "포스트잇", "펫 챗봇", "화면분할", "생산성"],
    download: {
      url: "https://github.com/Han-Jae-Won/desktop-pet/releases/download/1.0.4/DesktopPets.zip",
      filename: "DesktopPets.zip",
      size: desktopPetBuild.size,
      sha256: desktopPetBuild.sha256,
    },
    features: [
      {
        title: "귀여운 친구들",
        items: [
          "8그룹 119명 — 치이카와·공룡·자동차·로봇·문구·우주·정원·디저트",
          "바닥·창 위를 걷고 벽·천장·창 옆면을 타며, 가끔 바탕화면 아이콘 구경도 해요",
          "캐릭터마다 다른 걸음걸이·특기·효과, 함께 지내고 대화하면 최대 3배까지 성장",
          "바탕화면 빈 곳 더블클릭(또는 Ctrl+Alt+F)으로 그 자리에 멈추기(얼음)",
          "발밑 이름표·색 고리·호버 도움말 풍선, 12월 산타 모자·비 오면 우산",
        ],
      },
      {
        title: "펫 챗봇 & 로컬 AI",
        items: [
          "펫을 왼쪽 클릭하면 대화 창 — AI 서버 없이 PC 안에서 정해진 말을 알아들어요",
          "왕관 쓴 슈퍼 비서가 무슨 일이든 받아 담당 펫에게 시켜요 ('오늘 브리핑')",
          "담당 펫 14종: 할 일·메모·알림·뽀모도로·건강·일정·습관·통계·실행·검색·크롤링·뉴스·캡처·문장",
          "한글 오타 보정·학습, 사용자 별칭('말 등록:'), 이어 말하기('그거 지워')·삭제 되돌리기",
          "로컬 AI(선택): Ollama·LM Studio를 켜고 'AI 켜줘'를 말하면 모르는 질문도 내 PC 안에서 답변",
        ],
      },
      {
        title: "바탕화면 포스트잇 · 화면 분할",
        items: [
          "PC 바탕화면 포스트잇(Ctrl+Alt+N) — 펫을 꺼도 유지되며 할 일·메모와 양방향 실시간 연동",
          "체크리스트·수정·삭제도 양쪽 동시 반영, 색상 지정 및 정렬·숨기기 지원",
          "멀티 모니터 원클릭 이동 + 보조 창 제목 표시줄 더블클릭으로 다음 모니터 이동",
          "화면 분할: 좌우/상하 2·3·4분할 및 2×2 격자 분할로 작업 창 깔끔하게 배치",
        ],
      },
      {
        title: "캡처(한글 OCR) · 실행 · 인터넷",
        items: [
          "영역/전체 화면 캡처(Ctrl+Alt+X) → 주석 표시, PDF 묶기, RapidOCR 한국어 모델로 오프라인 글자 추출·자동 복사",
          "프로그램·.sh·.ps1·쉘 명령(Git Bash·PowerShell·cmd) 등록 및 실행, 기본 프로그램 우클릭 즉시 실행",
          "구글 검색 열기, 오늘의 뉴스·날씨(국내 구 단위) 보기, robots.txt 준수 웹 크롤링(최대 20쪽)",
          "명언·영어 회화·책 제목 등록 및 말풍선으로 들려주기",
        ],
      },
      {
        title: "집중 도우미 & 할 일·일정",
        items: [
          "뽀모도로 타이머(팻말 표시·배경음·시간대별 집중 히트맵) & 빠른 타이머('라면 3분')",
          "할 일(마감일·중요도 정렬), 알림 팝업(5분·10분 미루기), 타임박싱, 습관, 빠른 메모(#태그·고정)",
          "캘린더(.ics)·마크다운(.md) 내보내기, 하루 한 번 자동 zip 백업 및 손상 시 자동 복구",
        ],
      },
      {
        title: "일하는 하루 & 편의 기능",
        items: [
          "회의 감지(카메라·마이크)·Windows 방해 금지 모드 연동으로 자동 조용히",
          "출퇴근 자동 기록, 주 52시간 알림, 주간 리포트, 물·스트레칭 체크 및 휴식 알림",
          "출근 세트, 빠른 실행(명령 팔레트), 클립보드 기록·고정 스니펫, 다운로드 폴더 정리",
          "Windows 다크 모드 자동 감지, 첫 실행 웰컴 가이드·4탭 그림 도움말·단축키 치트시트(Ctrl+Alt+K)",
        ],
      },
    ],
    shortcuts: [
      { keys: "Ctrl + Alt + C", action: "슈퍼 비서와 대화" },
      { keys: "Ctrl + Alt + P", action: "뽀모도로 시작 / 일시정지" },
      { keys: "Ctrl + Alt + R", action: "할 일 알림 추가" },
      { keys: "Ctrl + Alt + H", action: "친구들 숨기기 / 보이기" },
      { keys: "Ctrl + Alt + F", action: "펫 동작 시작 / 정지 (얼음)" },
      { keys: "Ctrl + Alt + X", action: "화면 캡처 (영역 선택)" },
      { keys: "Ctrl + Alt + L", action: "할 일 목록" },
      { keys: "Ctrl + Alt + S", action: "집중 통계" },
      { keys: "Ctrl + Alt + M", action: "빠른 메모" },
      { keys: "Ctrl + Alt + W", action: "출근 세트 열기" },
      { keys: "Ctrl + Alt + Space", action: "빠른 실행 · 명령 팔레트" },
      { keys: "Ctrl + Alt + V", action: "클립보드 기록" },
      { keys: "Ctrl + Alt + T", action: "오늘 일정 (타임박싱)" },
      { keys: "Ctrl + Alt + N", action: "바탕화면 포스트잇 새 메모" },
      { keys: "Ctrl + Alt + K", action: "단축키 한눈에 보기" },
    ],
    privacy: [
      "모든 기록(친구들, 할 일, 통계, 일지, 백업)은 내 PC의 %LOCALAPPDATA%\\DesktopPets 폴더에만 저장돼요.",
      "할 일·메모·통계 같은 기록은 인터넷으로 보내지 않아요. 글자 추출(OCR)과 로컬 AI(Ollama·LM Studio)도 내 PC 안에서만 동작해요.",
      "인터넷은 검색·크롤링·뉴스·날씨 반응·bash 명령을 쓸 때만 사용하며, 트레이 → 설정 → 인터넷 기능에서 끌 수 있어요.",
      "앱 사용 시간은 프로그램 이름만 기록하고, 창 제목이나 입력 내용은 저장하지 않아요.",
      "클립보드 기록은 메모리에만 두고, 비밀번호 관리자나 비밀번호처럼 보이는 내용은 남기지 않아요.",
    ],
    uninstall: [
      "작업 표시줄 오른쪽 트레이의 치이카와 아이콘 → 종료",
      "'Windows 시작 시 실행'을 켰다면 먼저 끄기 (트레이 → 설정)",
      "DesktopPets.exe 파일 삭제",
      "기록까지 지우려면 %LOCALAPPDATA%\\DesktopPets 폴더 삭제",
    ],
  },
];

export function getToy(slug: string) {
  return toys.find((t) => t.slug === slug);
}

export function formatSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}
