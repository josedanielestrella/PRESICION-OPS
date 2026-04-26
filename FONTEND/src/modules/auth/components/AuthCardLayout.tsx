import Image from "next/image";
import book from "@/../public/book.png";

interface AuthCardLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AuthCardLayout({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthCardLayoutProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#d8edf8_0%,#f7fafc_42%,#eef4f8_100%)]" />
      <div className="absolute left-1/2 top-16 h-56 w-56 -translate-x-[140%] rounded-full bg-[#FECA39]/20 blur-3xl" />
      <div className="absolute right-1/2 bottom-12 h-64 w-64 translate-x-[150%] rounded-full bg-sky-300/20 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center justify-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-white/70 bg-white/90 shadow-[0_18px_45px_-24px_rgba(0,47,73,0.45)] backdrop-blur">
            <Image
              src={book}
              width={54}
              height={54}
              alt="Precision Ops"
              className="h-auto w-auto"
            />
          </div>
          <span className="mt-4 text-2xl font-semibold tracking-[0.18em] text-[#002F49]">
            PRECISION OPS
          </span>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-[0_28px_80px_-34px_rgba(15,23,42,0.38)] backdrop-blur-sm sm:p-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0b4e72]">
              {eyebrow}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-[#002F49] sm:text-4xl">
              {title}
            </h1>
          </div>

          {children}

          {footer ? (
            <div className="mt-8 border-t border-slate-200 pt-6">{footer}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
