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
      "치이카와와 친구들이 바탕화면 위를 걷고, 창을 타고, 간식을 먹으며 쑥쑥 자라요. " +
      "일할 땐 뽀모도로 타이머·할 일·알림·회의 감지까지 챙겨 주는 든든한 비서가 돼요. " +
      "설치 없이 파일 하나로 실행되고, 트레이 아이콘에서 모든 기능을 다룰 수 있어요.",
    version: desktopPetBuild.built.replaceAll("-", "."),
    released: desktopPetBuild.built,
    platform: "Windows",
    requirements: ["Windows 10 / 11 (64비트)", "설치 필요 없음 (exe 하나)", "디스크 약 40MB"],
    icon: "/toys/desktop-pet/icon.png",
    poster: "/toys/desktop-pet/poster.webp",
    video: "/toys/desktop-pet/promo.mp4",
    screenshots: desktopPetBuild.screenshots,
    tags: ["캐릭터", "바탕화면", "뽀모도로", "생산성"],
    download: {
      url: "/downloads/DesktopPets.exe",
      filename: "DesktopPets.exe",
      size: desktopPetBuild.size,
      sha256: desktopPetBuild.sha256,
    },
    features: [
      {
        title: "귀여운 친구들",
        items: [
          "캐릭터 16명 (MBTI별) 중에서 골라 1~10명까지",
          "바닥·창 위를 걷고 벽·천장·창 옆면을 타요",
          "클릭하면 간식 — 레벨이 오르면 최대 5배까지 성장",
          "곡예, 술래잡기, 공놀이, 부딪히면 한판 승부",
          "겨울엔 눈이 오고 12월엔 산타 모자",
        ],
      },
      {
        title: "집중 도우미",
        items: [
          "뽀모도로 타이머 — 팻말 들고 다니며 남은 시간 표시",
          "하루 목표·연속 기록, 집중 배경음(빗소리 등)",
          "집중 중엔 친구들이 조용히, 딴짓하면 살짝 말려요",
          "시간대별 집중 히트맵 — 잘 되는 시간에 권해 줘요",
        ],
      },
      {
        title: "할 일 · 일정",
        items: [
          "할 일 목록 — 마감일·중요도로 자동 정렬",
          "할 일 알림 ('오후 3시', '30분 후', 매일·평일·몇 분마다)",
          "타임박싱 — 할 일을 시간표에 끌어다 놓기",
          "습관 트래커, 빠른 메모, 아침 계획·저녁 회고",
        ],
      },
      {
        title: "일하는 하루",
        items: [
          "회의 감지 (카메라·마이크) — 숨거나 조용히, 회의 메모·후속 할 일",
          "출퇴근 자동 기록, 주 52시간 알림, 주간 리포트",
          "눈·물·자세·손목 휴식 알림, 퇴근 카운트다운",
          "출근 세트, 빠른 실행, 클립보드 기록, 다운로드 폴더 정리",
        ],
      },
    ],
    shortcuts: [
      { keys: "Ctrl + Alt + P", action: "뽀모도로 시작 / 일시정지" },
      { keys: "Ctrl + Alt + L", action: "할 일 목록" },
      { keys: "Ctrl + Alt + R", action: "할 일 알림 추가" },
      { keys: "Ctrl + Alt + T", action: "오늘 일정 (타임박싱)" },
      { keys: "Ctrl + Alt + M", action: "빠른 메모" },
      { keys: "Ctrl + Alt + S", action: "집중 통계" },
      { keys: "Ctrl + Alt + W", action: "출근 세트 열기" },
      { keys: "Ctrl + Alt + Space", action: "빠른 실행" },
      { keys: "Ctrl + Alt + V", action: "클립보드 기록" },
      { keys: "Ctrl + Alt + H", action: "친구들 숨기기 / 보이기" },
    ],
    privacy: [
      "모든 기록(친구들, 할 일, 통계, 일지)은 내 PC의 %LOCALAPPDATA%\\DesktopPets 폴더에만 저장돼요.",
      "인터넷으로 아무것도 보내지 않아요. 계정도 필요 없어요.",
      "앱 사용 시간은 프로그램 이름만 기록하고, 창 제목이나 입력 내용은 저장하지 않아요.",
      "클립보드 기록은 기본으로 꺼져 있고, 켜도 메모리에만 두며 비밀번호처럼 보이는 내용은 담지 않아요.",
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
