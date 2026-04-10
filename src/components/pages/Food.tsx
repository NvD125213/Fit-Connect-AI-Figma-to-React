import { BRAND } from "../../constants/figmaShared";

/** Figma node 3312:1283 — URL MCP có thể hết hạn sau ~7 ngày */
const FOOD_ASSETS = {
  r30: "https://www.figma.com/api/mcp/asset/b97cc857-783e-47a1-9926-ac29befc83e0",
  r31: "https://www.figma.com/api/mcp/asset/89b6b018-cc50-41ff-9f7b-618ceac33d23",
  r32: "https://www.figma.com/api/mcp/asset/c2cc7105-d145-41f6-93b5-ec1d185a9989",
  r33: "https://www.figma.com/api/mcp/asset/e59ba808-9ca2-49da-800e-960b48b9afc3",
  r34: "https://www.figma.com/api/mcp/asset/5cbc5a8c-1cef-47d2-8a01-b2bcf96e68b8",
  r35: "https://www.figma.com/api/mcp/asset/5e5f0c64-9efb-451f-82c4-ec9bc65694fa",
  r36: "https://www.figma.com/api/mcp/asset/4499e443-9447-499e-8251-ec89af04c012",
  r37: "https://www.figma.com/api/mcp/asset/7eab8bc7-475c-4af9-a232-3adb0c5b0cff",
  r38: "https://www.figma.com/api/mcp/asset/5dbced06-cf3d-48e4-9561-d0509bdee046",
  r39: "https://www.figma.com/api/mcp/asset/7e556540-4bb6-4984-9fac-86a7959cbb49",
  r40: "https://www.figma.com/api/mcp/asset/92185e24-830b-4228-bbb7-5521a04fb7af",
  r41: "https://www.figma.com/api/mcp/asset/205e875e-de9a-4a87-b212-09ac5210ab3c",
  r42: "https://www.figma.com/api/mcp/asset/4b638f85-dc96-4428-990b-6257780724d5",
  r43: "https://www.figma.com/api/mcp/asset/ad5a3a7e-3196-49d7-86f5-8c3e27a8581e",
} as const;

const DAYS = [
  {
    id: "mon",
    title: "Thứ Hai, ngày 6 tháng 4 năm 2026",
    kcal: "2000",
    kcalClass: "text-[#ff5e51]",
    photos: [
      FOOD_ASSETS.r30,
      FOOD_ASSETS.r31,
      FOOD_ASSETS.r32,
      FOOD_ASSETS.r33,
    ],
  },
  {
    id: "tue",
    title: "Thứ Ba, ngày 7 tháng 4 năm 2026",
    kcal: "1000",
    kcalClass: "text-fc-primaryDark",
    photos: [
      FOOD_ASSETS.r34,
      FOOD_ASSETS.r35,
      FOOD_ASSETS.r36,
      FOOD_ASSETS.r37,
    ],
  },
  {
    id: "wed",
    title: "Thứ Tư, ngày 8 tháng 4 năm 2026",
    kcal: "2500",
    kcalClass: "text-[#ff5e51]",
    photos: [FOOD_ASSETS.r38, FOOD_ASSETS.r39, FOOD_ASSETS.r40],
  },
  {
    id: "thu",
    title: "Thứ Năm, ngày 9 tháng 4 năm 2026",
    kcal: "800",
    kcalClass: "text-fc-primaryDark",
    photos: [FOOD_ASSETS.r41, FOOD_ASSETS.r42, FOOD_ASSETS.r43],
  },
  {
    id: "fri",
    title: "Thứ Sáu, ngày 10 tháng 4 năm 2026",
    kcal: "1200",
    kcalClass: "text-[#ff5e51]",
    photos: [
      FOOD_ASSETS.r30,
      FOOD_ASSETS.r31,
      FOOD_ASSETS.r32,
      FOOD_ASSETS.r33,
    ],
  },
] as const;

export default function Food() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[420px] flex-col bg-[#F9FAFB]">
      {/* Header thu gọn lại một chút cho thanh thoát */}
      <header className="rounded-b-[32px] bg-fc-header px-6 pb-8 pt-6 shadow-md shadow-fc-header/10">
        <div className="flex items-center justify-center gap-2">
          <img
            src={BRAND.logo}
            alt="FitConnect"
            className="h-[40px] w-auto object-contain"
          />
          <img
            src={BRAND.logoText}
            alt=""
            className="h-[22px] w-auto object-contain"
          />
        </div>
      </header>

      <main className="flex-1 px-5 pb-[100px] pt-6">
        <div className="mb-6 flex items-end justify-between px-1">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Nhật ký ăn uống</h1>
            <p className="text-xs text-gray-500">
              Theo dõi năng lượng mỗi ngày
            </p>
          </div>
          <button className="text-xs font-semibold text-blue-600 hover:underline">
            Chi tiết
          </button>
        </div>

        <div className="space-y-4">
          {DAYS.map((day) => (
            <article
              key={day.id}
              className="group overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.04)] transition-all active:scale-[0.98]">
              {/* Header Card: Làm gọn lại, chữ ngày nhỏ đi, kcal tinh tế hơn */}
              <div className="flex items-center gap-4 justify-between border-b border-gray-50 px-4 py-3">
                <div className="flex items-center">
                  {/* Dấu chấm tạo điểm nhấn */}
                  <h2 className="text-[13px] font-bold tracking-wide text-gray-700 uppercase">
                    {day.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[15px] font-black tracking-tight ${day.kcalClass || "text-orange-500"}`}>
                    {day.kcal}
                  </span>
                  <span className="text-[10px] font-bold text-gray-400">
                    KCAL
                  </span>
                </div>
              </div>

              {/* Photos Section: Bố cục ngang mượt mà */}
              <div className="flex gap-2.5 px-4 py-4 overflow-x-auto no-scrollbar">
                {day.photos.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-gray-100 ring-1 ring-black/[0.03]">
                    <img
                      src={src}
                      alt=""
                      className="size-full object-cover transition-transform group-hover:scale-110"
                    />
                  </div>
                ))}

                <button className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50/50 text-gray-400 transition-colors hover:bg-gray-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
