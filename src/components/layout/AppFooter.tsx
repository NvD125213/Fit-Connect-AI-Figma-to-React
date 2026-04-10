import type { ReactNode } from "react";
import { NavLink, useLocation, useParams } from "react-router-dom";
import { FOOTER } from "../../constants/figmaShared";
import { IoClose } from "react-icons/io5";
import { IoStar } from "react-icons/io5";
import { IoHeart } from "react-icons/io5";

const navIconWrap =
  "flex items-center justify-center rounded-full transition-[background-color,box-shadow,transform] duration-200 ease-out motion-reduce:transition-none";

const ASSETS = {
  mic: "https://www.figma.com/api/mcp/asset/fe37a1af-61a1-4c52-bfdc-9e6c816ca123",
  camera:
    "https://www.figma.com/api/mcp/asset/a53e09d6-82bd-4d8e-ba0b-6754e3623170",
  appStore:
    "https://www.figma.com/api/mcp/asset/eec5bbe3-f16b-43b8-8b66-556025db1c7f",
} as const;

function FooterIconLink({
  to,
  end,
  label,
  className,
  children,
}: {
  to: string;
  end?: boolean;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={label}
      className={({ isActive }) =>
        `${navIconWrap} ${className ?? ""} ${
          isActive
            ? "bg-zinc-400/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)] ring-1 ring-white/30"
            : "hover:bg-white/15 active:scale-95"
        }`
      }>
      {children}
    </NavLink>
  );
}

export function AppFooter() {
  const { id } = useParams();
  const location = useLocation();

  const isChatDetail = !!id;
  const isCoachRoute = location.pathname === "/coach";

  return (
    <footer className="fixed bottom-6 left-3 right-3 z-50 flex flex-col items-center gap-3">
      {/* 1. KHUNG NHẬP TIN NHẮN (Chỉ hiện khi vào chi tiết chat) */}
      {isChatDetail && (
        <div className="w-full max-w-[420px] px-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center gap-3 rounded-[18px] bg-white/80 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-md">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full bg-black/5">
              <img src={ASSETS.camera} alt="" className="size-5" />
            </button>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full bg-black/5">
              <img src={ASSETS.appStore} alt="" className="size-5" />
            </button>
            <div className="flex min-w-0 flex-1 items-center rounded-full border border-black/20 bg-white/60 px-4 py-2">
              <input
                className="min-w-0 flex-1 bg-transparent text-[17px] focus:outline-none"
                placeholder="iMessage"
              />
              <button
                type="button"
                className="ml-2 grid size-8 place-items-center rounded-full bg-black/5">
                <img src={ASSETS.mic} alt="" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. KHUNG YÊU THÍCH (Chỉ hiện khi ở route /coach) */}
      {isCoachRoute && (
        <div className="w-full max-w-[420px] animate-in fade-in slide-in-from-bottom-2 duration-300 px-1">
          <div className="flex items-center justify-around rounded-[32px] py-2 shadow-[0_8px_25px_rgba(0,0,0,0.15)] backdrop-blur-sm border border-white/40">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border-[2px] border-[#ff5f57] bg-white text-[28px] font-bold text-[#ff5f57] transition hover:scale-110 active:scale-90">
              <IoClose />
            </button>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border-[2px] border-[#17a0ff] bg-white text-[18px] text-[#17a0ff] transition hover:scale-110 active:scale-90">
              <IoStar />
            </button>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border-[2px] border-[#10d990] bg-white text-[20px] text-[#10d990] transition hover:scale-110 active:scale-90">
              <IoHeart />
            </button>
          </div>
        </div>
      )}

      {/* 3. THANH ĐIỀU HƯỚNG CHÍNH (Luôn nằm dưới cùng) */}
      <div className="w-full max-w-[420px]">
        <div
          className="relative flex min-h-[60px] w-full items-center justify-between gap-1 rounded-[32px] bg-fc-primaryDark px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[inset_0_0_25px_10px_#2952e2]"
          role="navigation">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={`${navIconWrap} size-10 shrink-0`}>
            <img
              src={FOOTER.refreshIcon}
              alt=""
              className="size-5 object-contain"
            />
          </button>

          <FooterIconLink to="/map" label="Bản đồ" className="size-10 shrink-0">
            <img src={FOOTER.search} alt="" className="size-7 object-contain" />
          </FooterIconLink>

          <FooterIconLink
            to="/"
            end
            label="Trang chủ"
            className="size-10 shrink-0">
            <img src={FOOTER.person} alt="" className="size-5 object-contain" />
          </FooterIconLink>

          <FooterIconLink
            to="/chat"
            label="Tin nhắn"
            className="size-10 shrink-0">
            <img src={FOOTER.mess} alt="" className="size-5 object-contain" />
          </FooterIconLink>

          <FooterIconLink
            to="/food"
            label="Dinh dưỡng"
            className="size-10 shrink-0">
            <img src={FOOTER.food} alt="" className="size-5 object-contain" />
          </FooterIconLink>
        </div>
      </div>
    </footer>
  );
}
