import Link from "next/link";
import { Fraunces, Space_Grotesk } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const PAPER = "#FFF1F5";

export default function Home() {
  return (
    <main
      className={`${display.variable} ${body.variable} min-h-screen text-[#3B0B22]`}
      style={{
        backgroundColor: PAPER,
        backgroundImage: "radial-gradient(rgba(59,11,34,0.09) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* NAV */}
      <header className="flex items-center justify-between px-6 py-6 sm:px-12">
        <span
          className="text-2xl tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontStyle: "italic" }}
        >
          KUTT
        </span>
        <nav className="hidden items-center gap-8 text-sm font-medium sm:flex">
          <Link href="/shorten" className="transition-colors hover:text-[#FF2D78]">
            Shorten
          </Link>
          <Link href="/github" className="transition-colors hover:text-[#FF2D78]">
            GitHub
          </Link>
        </nav>
        <Link
          href="/shorten"
          className="rounded-full bg-[#3B0B22] px-5 py-2 text-sm font-semibold text-[#FFF1F5] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#FF2D78] focus-visible:ring-offset-2"
        >
          Cut a link →
        </Link>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pb-24 pt-8 sm:px-12 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3B0B22]/15 bg-white/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#B8285F]">
            <span aria-hidden>✂</span> Ticket No. 000001 · Unlimited cuts
          </p>

          <h1
            className="text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Cut your links
            <br />
            down to{" "}
            <span style={{ fontStyle: "italic", color: "#FF2D78" }}>size.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg text-[#6B2C48]">
            Paste a long, clunky URL. Get back something short enough to
            say out loud — and actually remember.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/shorten"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FF2D78] px-7 py-3.5 font-semibold text-white shadow-[0_8px_0_0_#B8285F] transition-transform hover:-translate-y-1 active:translate-y-0 active:shadow-none focus-visible:ring-2 focus-visible:ring-[#3B0B22] focus-visible:ring-offset-2"
            >
              Cut a Link
              <span className="transition-transform group-hover:rotate-[20deg]" aria-hidden>
                ✂
              </span>
            </Link>
            <Link
              href="/github"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#3B0B22]/15 px-7 py-3.5 font-semibold text-[#3B0B22] transition-colors hover:border-[#3B0B22]/40"
            >
              View source
            </Link>
          </div>
        </div>

        {/* Ticket stub visual */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md -rotate-2 rounded-2xl bg-white shadow-[0_25px_50px_-12px_rgba(59,11,34,0.35)] transition-transform hover:rotate-0">
            <div className="flex">
              <div className="min-w-0 flex-1 p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B8285F]">
                  Before
                </p>
                <p
                  className="mt-3 break-all text-sm text-[#6B2C48]"
                  style={{ fontFamily: "ui-monospace, monospace" }}
                >
                  https://example.com/blog/2026/08/why-long-urls-are-annoying
                </p>
              </div>

              <div className="relative flex w-6 flex-shrink-0 items-center justify-center">
                <div
                  className="absolute -top-3 h-6 w-6 rounded-full"
                  style={{ backgroundColor: PAPER }}
                />
                <div
                  className="absolute -bottom-3 h-6 w-6 rounded-full"
                  style={{ backgroundColor: PAPER }}
                />
                <div className="h-full border-l-2 border-dashed border-[#3B0B22]/20" />
              </div>

              <div className="min-w-0 flex-1 rounded-r-2xl bg-[#FFE3ED] p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B8285F]">
                  After
                </p>
                <p
                  className="mt-3 text-lg sm:text-xl"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                >
                  kutt.ly/x7F9
                </p>
                <div
                  className="mt-4 h-6 w-full opacity-40"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #3B0B22 0px, #3B0B22 2px, transparent 2px, transparent 6px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE TICKETS */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { title: "Custom slugs", copy: "Pick your own short code, not just random letters." },
            { title: "Instant redirects", copy: "Clicks land in milliseconds, no waiting room." },
            { title: "Free, forever", copy: "No paywall, no card required — just cut and go." },
          ].map((f, i) => (
            <div
              key={f.title}
              className={`rounded-xl border border-[#3B0B22]/10 bg-white p-6 shadow-sm ${
                i === 1 ? "sm:-translate-y-3" : ""
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B8285F]">
                Admit one
              </p>
              <h3
                className="mt-2 text-xl"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
              >
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-[#6B2C48]">{f.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#3B0B22]/10 px-6 py-8 text-center text-sm text-[#6B2C48] sm:px-12">
        KUTT — making long links short since 2026.
      </footer>
    </main>
  );
}
