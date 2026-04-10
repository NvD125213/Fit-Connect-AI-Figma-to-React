import { Link, useParams } from "react-router-dom";
import { BRAND } from "../../constants/figmaShared";
import { getConversationById } from "../../data/messages";
import { IoChevronBackOutline } from "react-icons/io5";

/** Figma node 3312:1202 — ảnh MCP có thể hết hạn sau ~7 ngày. */
const ASSETS = {
  avatarMask:
    "https://www.figma.com/api/mcp/asset/635d1e84-7691-4be1-a016-b23665d514e6",
  avatarFallback:
    "https://www.figma.com/api/mcp/asset/811895fe-0869-409a-8856-bc8d4c1530e7",
  mic: "https://www.figma.com/api/mcp/asset/fe37a1af-61a1-4c52-bfdc-9e6c816ca123",
  camera:
    "https://www.figma.com/api/mcp/asset/a53e09d6-82bd-4d8e-ba0b-6754e3623170",
  appStore:
    "https://www.figma.com/api/mcp/asset/eec5bbe3-f16b-43b8-8b66-556025db1c7f",
} as const;

function BubbleFriend({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative max-w-[78%] rounded-[20px] rounded-bl-none bg-[#e9e9ed] px-3.5 py-2.5 text-[17px] leading-[22px] text-black">
      {children}
      {/* Đuôi nhọn bên trái */}
      <span className="absolute bottom-0 -left-2 size-4 bg-[#e9e9ed] clip-bubble-left" />
    </div>
  );
}

function BubbleMe({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative max-w-[78%] rounded-[20px] rounded-br-none bg-fc-primary px-3.5 py-2.5 text-[17px] leading-[22px] text-white">
      {children}
      {/* Đuôi nhọn bên phải */}
      <span className="absolute bottom-0 -right-2 size-4 bg-fc-primary clip-bubble-right" />
    </div>
  );
}

export default function MesDetail() {
  const { id } = useParams();
  const convo = getConversationById(id);

  return (
    <div className="mx-auto flex h-svh w-full max-w-[420px] flex-col overflow-hidden bg-white font-sans text-black antialiased">
      <div className="sticky top-0 z-30 bg-white">
        <header className="rounded-b-[100px] bg-fc-header px-6 pb-5 pt-6">
          <div className="flex items-center justify-center gap-2">
            <img
              src={BRAND.logo}
              alt="FitConnect"
              className="h-[63px] w-[86px] object-contain"
            />
            <img
              src={BRAND.logoText}
              alt=""
              className="h-[33px] w-[188px] max-w-[55%] object-contain"
            />
          </div>
        </header>

        <div className="-mt-1 border-b border-black/10 bg-white">
          <div className="flex items-center gap-3 px-4 py-3">
            <Link
              to="/chat"
              className="inline-flex items-center gap-1 text-[17px] leading-none text-black/90 transition hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-green/40"
              aria-label="Quay lại danh sách tin nhắn">
              <span className="text-[18px] leading-none">
                <IoChevronBackOutline />
              </span>
              <span>Quay lại</span>
            </Link>

            <div className="mx-auto flex min-w-0 flex-col items-center">
              <div className="relative size-10">
                <img
                  src={ASSETS.avatarFallback}
                  alt=""
                  className="absolute inset-0 size-10 object-contain opacity-0"
                />
                <div
                  className="absolute inset-0 size-10"
                  style={{
                    maskImage: `url('${ASSETS.avatarMask}')`,
                    WebkitMaskImage: `url('${ASSETS.avatarMask}')`,
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskSize: "cover",
                    WebkitMaskSize: "cover",
                  }}>
                  <img
                    src={convo?.avatar ?? ASSETS.avatarFallback}
                    alt=""
                    className="size-full rounded-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[11px] leading-[13px] text-black">
                <span className="max-w-[250px] truncate">
                  {convo?.name ?? "Tin nhắn"}
                </span>
                <span className="text-[9px] leading-none text-[#818992]">
                  ›
                </span>
              </div>
            </div>

            <div className="w-[86px]" aria-hidden />
          </div>
        </div>
      </div>

      <main className="flex flex-1 flex-col-reverse overflow-y-auto px-4 pt-5 pb-[calc(200px+env(safe-area-inset-bottom))]">
        {" "}
        <div className="flex flex-col gap-3">
          <div className="flex justify-end">
            <BubbleMe>Mình muốn tập trong khoảng 7 - 9h tối</BubbleMe>
          </div>

          <div className="flex justify-start">
            <BubbleFriend>
              Dạ được ạ, chị cho em xin tình trạng sức khỏe của mình nhé!
            </BubbleFriend>
          </div>

          <div className="flex justify-end">
            <BubbleMe>
              Mình cao 1m4, nặng 55kg, đang hơi nhiều mỡ, muốn giảm về 50kg.
              Mình nấu ăn tại nhà và biết nấu khá nhiều món
            </BubbleMe>
          </div>

          <div className="flex justify-start">
            <BubbleFriend>
              Dạ em hiểu rồi ạ, em sẽ xếp lịch để gặp và tư vấn sâu hơn ạ, chị
              đợi em chút nhé!
            </BubbleFriend>
          </div>
        </div>
      </main>
    </div>
  );
}
