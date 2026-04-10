import { Button } from "../ui/Button";

function LogoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden
    >
      <path
        d="M12 3C8.5 3 5.5 5.2 4.3 8.2c-.2.5-.3 1-.3 1.5 0 2.5 1.5 4.6 3.7 5.5v3.3c0 .6.4 1 1 1h6.6c.6 0 1-.4 1-1v-3.3c2.2-.9 3.7-3 3.7-5.5 0-.5-.1-1-.3-1.5C18.5 5.2 15.5 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 21h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-fit-border/60 bg-fit-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fit-primary"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fit-primary-muted text-fit-primary"
            aria-hidden
          >
            <LogoIcon />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            FitConnect
            <span className="text-fit-primary"> AI</span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-fit-muted md:flex"
          aria-label="Điều hướng chính"
        >
          <a href="#features" className="transition hover:text-white">
            Tính năng
          </a>
          <a href="#plans" className="transition hover:text-white">
            Gói dịch vụ
          </a>
          <a href="#cta" className="transition hover:text-white">
            Dùng thử
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            className="hidden px-3 sm:inline-flex sm:min-h-10"
          >
            Đăng nhập
          </Button>
          <Button variant="primary" className="px-4 sm:min-h-10">
            Bắt đầu miễn phí
          </Button>
        </div>
      </div>
    </header>
  );
}
