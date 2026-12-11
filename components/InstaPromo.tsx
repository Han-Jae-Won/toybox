// 인스타그램 홍보 배너: 프로그램이 마음에 들면 좋아요·댓글 부탁
export const INSTAGRAM_URL = "https://www.instagram.com/supermanderam/";
export const INSTAGRAM_HANDLE = "@supermanderam";

export default function InstaPromo({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`overflow-hidden rounded-3xl bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px] shadow-sm ${className}`}>
      <div className="flex flex-col items-center gap-4 rounded-[calc(1.5rem-2px)] bg-card px-6 py-6 text-center sm:flex-row sm:text-left">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <div className="flex-1">
          <p className="font-display text-xl sm:text-2xl">프로그램이 마음에 드셨나요? 💕</p>
          <p className="mt-1 text-sm text-muted">
            인스타그램에 <b className="text-foreground">좋아요</b>와 <b className="text-foreground">댓글</b>을 남겨 주시면
            다음 장난감을 만드는 데 큰 힘이 돼요!
          </p>
        </div>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-gradient-to-r from-[#ee2a7b] to-[#6228d7] px-5 py-2.5 font-semibold text-white shadow-sm hover:brightness-110">
          인스타그램 {INSTAGRAM_HANDLE} 가기
        </a>
      </div>
    </aside>
  );
}
