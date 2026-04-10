import { useNavigate } from "react-router-dom";
import { BRAND } from "../../constants/figmaShared";

const ASSETS = {
  cover:
    "https://www.figma.com/api/mcp/asset/be45758b-b8fa-4090-928f-c27670eec19a",
  reviewer1:
    "https://www.figma.com/api/mcp/asset/3725be4d-0883-4341-9131-c11ceb13a40b",
  reviewer2:
    "https://www.figma.com/api/mcp/asset/8b5f39a3-4c9a-4534-afae-701bd23984c4",
  star: "https://www.figma.com/api/mcp/asset/a22a0170-67d0-4a3c-8895-0e881de890b3",
} as const;

const ratingRows = [
  { label: 5, value: 54, fill: 0.92 },
  { label: 4, value: 14, fill: 0.35 },
  { label: 3, value: 3, fill: 0.14 },
  { label: 2, value: 1, fill: 0.08 },
  { label: 1, value: 0, fill: 0 },
] as const;

const feedbacks = [
  {
    id: "1",
    name: "Tâm An",
    avatar: ASSETS.reviewer1,
    text: "PT rất có tâm, nghiêm khắc có mức độ mình đã giảm được 10kg sau 7 tháng tập với cô <3 <3",
  },
  {
    id: "2",
    name: "Đỗ Tùng",
    avatar: ASSETS.reviewer2,
    text: "Cô đưa giáo án rất chuẩn, mình tăng khá tốt sau 3 tháng tập với cô",
  },
] as const;

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <img
          key={i}
          src={ASSETS.star}
          alt=""
          className={`${className} object-contain`}
        />
      ))}
    </div>
  );
}

export default function Coach() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-full max-w-[420px] bg-linear-to-b from-white to-[#ddecff] pb-[170px]">
      <header className="rounded-b-[100px] bg-fc-header px-6 pb-8 pt-6">
        <div className="flex items-center justify-center gap-2">
          <img
            src={BRAND.logo}
            alt="FitConnect"
            className="h-[63px] w-[86px] object-contain"
          />
          <img
            src={BRAND.logoText}
            alt=""
            className="h-[33px] w-[188px] max-w-[50%] object-contain"
          />
        </div>
      </header>

      <div className="border-b border-neutral-200/70 bg-transparent px-3 py-2">
        <div className="mx-auto flex h-[48px] w-full max-w-[360px] overflow-hidden rounded-full border border-[#79747e]">
          <button
            type="button"
            onClick={() => navigate("/map")}
            className="flex flex-1 items-center justify-center gap-2 rounded-bl-full rounded-tl-full border-r border-[#79747e] bg-white px-3 text-[14px] font-medium text-[#1d1b20] transition-colors duration-200">
            PHÒNG TẬP
          </button>
          <button
            type="button"
            onClick={() => navigate("/coach")}
            className="flex flex-1 items-center justify-center gap-2 rounded-br-full rounded-tr-full bg-[#b2d5ff] px-3 text-[14px] font-medium text-[#4a4459] transition-colors duration-200">
            <span className="text-[16px]">✓</span>
            HUẤN LUYỆN VIÊN
          </button>
        </div>
      </div>

      <section className="px-5 pt-2">
        <article className="rounded-[10px] bg-white p-3 shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
          <div className="flex gap-3">
            <div className="h-[129px] w-[129px] shrink-0 overflow-hidden rounded-[10px]">
              <img
                src={ASSETS.cover}
                alt=""
                className="size-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-center text-[52px] font-bold leading-none text-[#3f3f3f]">
                4.8
              </p>
              <div className="mt-1 flex justify-center">
                <Stars />
              </div>
              <div className="mt-2 space-y-1">
                {ratingRows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center gap-1.5 text-[12px]">
                    <span className="w-2 text-right">{r.label}</span>
                    <img
                      src={ASSETS.star}
                      alt=""
                      className="size-[10px] object-contain"
                    />
                    <div className="h-[5px] flex-1 rounded-full bg-[#d9d9d9]">
                      <div
                        className="h-full rounded-full bg-[#07a6ff]"
                        style={{ width: `${r.fill * 100}%` }}
                      />
                    </div>
                    <span className="w-6 text-right">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <h2 className="text-[40px] font-bold leading-[1.1] text-[#252525]">
              Trần Phương Thảo, 21
            </h2>
            <p className="mt-1 text-[12px] leading-[25px] text-[#252525]">
              PT tại LinhNam Fitness, Hoàng Mai
            </p>
            <p className="text-[12px] leading-[25px] text-[#252525]">
              5 năm kinh nghiệm PT
            </p>
            <p className="text-[12px] leading-[25px] text-[#252525]">
              Có chứng chỉ PT Quốc Tế
            </p>
          </div>

          <div className="mt-2 rounded-[10px] bg-linear-to-br from-white to-[#b2d5ff] p-2">
            <div className="max-h-[130px] space-y-2 overflow-y-auto pr-1">
              {feedbacks.map((f) => (
                <div key={f.id} className="rounded-[10px] bg-white p-2">
                  <div className="flex items-start gap-2">
                    <img
                      src={f.avatar}
                      alt=""
                      className="size-9 shrink-0 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[12px] font-bold">
                          {f.name}
                        </p>
                        <Stars className="size-[13px]" />
                      </div>
                      <p className="text-[10px] leading-tight text-black/80">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
