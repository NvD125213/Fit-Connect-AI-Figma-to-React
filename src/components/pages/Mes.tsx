import { Link } from "react-router-dom";
import { BRAND } from "../../constants/figmaShared";
import { CONVERSATIONS } from "../../data/messages";

function IconCircleButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-full bg-zinc-400/70 text-white shadow-sm transition active:scale-95">
      {children}
    </button>
  );
}

export default function Mes() {
  return (
    <div className="mx-auto w-full max-w-[420px] pb-22 bg-white font-sans text-black antialiased">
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

      <section className="-mt-1 px-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-roboto text-[34px] font-black leading-[41px]">
            Tin nhắn
          </h1>
          <div className="flex items-center gap-2">
            <IconCircleButton label="Tùy chọn">
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="currentColor"
                aria-hidden>
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </IconCircleButton>
            <IconCircleButton label="Soạn tin nhắn">
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
              </svg>
            </IconCircleButton>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-[10px] bg-zinc-200/70 px-3 py-2">
          <svg
            viewBox="0 0 24 24"
            className="size-5 text-black/40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-3.6-3.6" />
          </svg>
          <input
            className="w-full bg-transparent text-[17px] text-black placeholder:text-black/45 focus:outline-none"
            placeholder="Search"
            aria-label="Tìm kiếm tin nhắn"
          />
          <svg
            viewBox="0 0 24 24"
            className="size-5 text-black/40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden>
            <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" />
            <path d="M19 11a7 7 0 0 1-14 0" />
            <path d="M12 18v3" />
          </svg>
        </div>
      </section>

      <main className="pt-3">
        <ul className="divide-y divide-black/10">
          {CONVERSATIONS.map((c) => (
            <li key={c.id} className="relative">
              <Link
                to={`/chat/${c.id}`}
                className="flex w-full items-start gap-3 px-4 py-3 text-left transition-[background-color,transform,box-shadow] duration-200 ease-out hover:bg-black/3 hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-green/40 motion-reduce:transition-none">
                <div className="relative mt-0.5 shrink-0">
                  {c.unread ? (
                    <span
                      aria-hidden
                      className="absolute -left-3 top-1/2 grid size-[11px] -translate-y-1/2 place-items-center">
                      <span className="absolute size-[11px] animate-ping rounded-full bg-fc-green/35 motion-reduce:animate-none" />
                      <span className="absolute size-[19px] rounded-full bg-fc-green/10 ring-1 ring-fc-green/25 blur-[0.2px]" />
                      <span className="relative size-[11px] rounded-full bg-fc-green shadow-[0_0_0_2px_rgba(255,255,255,0.95)]" />
                    </span>
                  ) : null}
                  <img
                    src={c.avatar}
                    alt=""
                    className="size-[45px] rounded-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="truncate font-roboto text-[17px] font-black leading-[22px]">
                      {c.name}
                    </p>
                    <div className="flex items-center gap-2 text-[15px] leading-5 text-black/50">
                      <span className="shrink-0">{c.time}</span>
                      <span aria-hidden className="text-black/30">
                        ›
                      </span>
                    </div>
                  </div>

                  <p className="mt-1 truncate font-roboto text-[15px] font-black leading-5 text-black/55">
                    {c.meta}
                  </p>
                  <p className="truncate font-roboto text-[15px] leading-5 text-black/45">
                    {c.preview}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
