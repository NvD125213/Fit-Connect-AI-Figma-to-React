/** Figma node 89:1672 — ảnh MCP có thể hết hạn sau ~7 ngày */
const ASSETS = {
  foodPhoto:
    "https://www.figma.com/api/mcp/asset/fdd07ae3-9c84-4b39-90a6-8aea48c3f151",
  gallery:
    "https://www.figma.com/api/mcp/asset/79169402-9294-43fe-a5c3-582939e6ebbf",
  upload:
    "https://www.figma.com/api/mcp/asset/edcd28db-5248-4b8e-ae1b-56c6b49c3215",
  reload:
    "https://www.figma.com/api/mcp/asset/75a7401c-a8c0-4fec-8898-92d18fa98a2d",
  flash:
    "https://www.figma.com/api/mcp/asset/86066d48-57ee-4ebf-bcd6-2d8c42f32ce4",
  logo: "https://www.figma.com/api/mcp/asset/a0038e33-f5c8-4bfc-a0ad-976a1132d9e7",
  logoText:
    "https://www.figma.com/api/mcp/asset/28b8267f-e971-4c63-b045-ad87a8dc94b3",
  touchCircle:
    "https://www.figma.com/api/mcp/asset/a32cade5-738c-4da3-a9c3-f50c504f53c7",
  iconPad:
    "https://www.figma.com/api/mcp/asset/2807b0ba-24d2-4ced-8948-b7bd3931c540",
} as const;

const cardShadow = "shadow-[0_4px_4px_rgba(0,0,0,0.25)]";

export default function Locket() {
  return (
    <div className="mx-auto flex w-full max-w-[420px] pb-22 flex-col bg-white font-roboto text-black antialiased">
      <header className="rounded-b-[100px] bg-fc-header px-6 pb-8 pt-6">
        <div className="flex items-center justify-center gap-2">
          <img
            src={ASSETS.logo}
            alt="FitConnect"
            className="h-[63px] w-[86px] object-contain"
          />
          <img
            src={ASSETS.logoText}
            alt=""
            className="h-[33px] w-[188px] max-w-[55%] object-contain"
          />
        </div>
      </header>

      <h1 className="mt-6 px-4 text-center font-roboto text-[20px] font-black leading-tight tracking-wide text-fc-primary">
        MỘT CHẠM TÍNH CALORIES
      </h1>

      <div className="relative mx-auto mt-5 w-[min(100%,292px)] shrink-0">
        <div className="relative aspect-square w-full overflow-hidden rounded-[37px]">
          <img
            src={ASSETS.foodPhoto}
            alt="Món ăn"
            className="size-full object-cover"
          />
          <div className="absolute left-3 top-3 flex size-8 items-center justify-center">
            <img
              src={ASSETS.iconPad}
              alt=""
              className="absolute size-8 object-contain"
            />
            <img
              src={ASSETS.flash}
              alt=""
              className="relative z-10 size-[17px] object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Làm mới ảnh"
            className="absolute right-3 top-3 flex size-8 items-center justify-center">
            <img
              src={ASSETS.iconPad}
              alt=""
              className="absolute size-8 object-contain"
            />
            <img
              src={ASSETS.reload}
              alt=""
              className="relative z-10 size-[21px] object-contain"
            />
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 px-6">
        <button
          type="button"
          aria-label="Chọn ảnh từ thư viện"
          className="flex size-12 shrink-0 items-center justify-center rounded-full transition-transform active:scale-95">
          <img
            src={ASSETS.gallery}
            alt=""
            className="size-[47px] object-contain"
          />
        </button>

        <button
          type="button"
          className="relative flex h-[85px] w-[85px] shrink-0 flex-col items-center justify-center rounded-full transition-transform active:scale-95">
          <img
            src={ASSETS.touchCircle}
            alt=""
            className="absolute inset-[-5%] size-[110%] max-w-none object-contain"
          />
          <span className="relative z-10 px-1 text-center font-roboto text-[15px] font-bold leading-[1.05] tracking-wide text-white">
            CHẠM
            <br />
            để xem
            <br />
            calories
          </span>
        </button>

        <button
          type="button"
          aria-label="Tải ảnh lên"
          className="flex size-11 shrink-0 items-center justify-center rounded-full transition-transform active:scale-95">
          <img
            src={ASSETS.upload}
            alt=""
            className="size-[43px] object-contain"
          />
        </button>
      </div>

      <div className="mt-8 flex min-h-0 gap-3 px-5 pb-4">
        <label className="sr-only" htmlFor="food-note">
          Ghi chú món ăn
        </label>
        <textarea
          id="food-note"
          name="note"
          rows={4}
          placeholder="Nhập mô tả hoặc ghi chú…"
          className={`min-h-[97px] min-w-0 flex-1 resize-none rounded-[10px] border border-fc-primary bg-white p-3 font-roboto text-sm text-fc-ink outline-none ring-fc-primary/30 placeholder:text-neutral-400 focus:ring-2 ${cardShadow}`}
        />
        <div className="flex w-[94px] shrink-0 flex-col gap-2">
          <button
            type="button"
            className="flex min-h-[52px] flex-1 flex-col items-center justify-center rounded-[10px] bg-fc-primary px-1 font-roboto text-[13px] font-black leading-tight tracking-wide text-white transition-opacity hover:opacity-95 active:scale-[0.98]">
            <span>TỰ ĐỘNG</span>
            <span>GHI CHÚ</span>
          </button>
          <button
            type="button"
            className="flex h-[37px] shrink-0 items-center justify-center rounded-[10px] bg-[#07a6ff] px-1 font-roboto text-[15px] font-black tracking-wide text-white transition-opacity hover:opacity-95 active:scale-[0.98]">
            CHỈNH SỬA
          </button>
        </div>
      </div>
    </div>
  );
}
