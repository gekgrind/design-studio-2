"use client";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      className="relative pt-14 pb-10"
      style={{ background: "var(--ink)", color: "var(--mist)" }}
    >
      <div className="wrap">
        <div className="grid grid-cols-12 gap-6 items-end border-t pt-10" style={{ borderColor: "rgba(236,230,220,0.18)" }}>
          <div className="col-span-12 md:col-span-5">
            <div
              className="font-display"
              style={{
                fontSize: "clamp(28px, 3vw, 42px)",
                lineHeight: 1,
                color: "var(--bone)",
              }}
            >
              Entrepreneur<span className="font-display-italic">ia</span>
              <span
                className="font-mono ml-3 align-middle"
                style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--mist)" }}
              >
                Design Studio
              </span>
            </div>
            <p className="mt-4 max-w-[42ch]" style={{ lineHeight: 1.6 }}>
              A boutique studio building the website, the booking experience, and the marketing
              system underneath — for owner-led salons.
            </p>
          </div>

          <nav className="col-span-6 md:col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] space-y-2" aria-label="Footer">
            <a className="block link-u cursor-pointer" href="#work">Featured work</a>
            <a className="block link-u cursor-pointer" href="#services">Services</a>
            <a className="block link-u cursor-pointer" href="#process">Process</a>
            <a className="block link-u cursor-pointer" href="#studio">Studio</a>
            <a className="block link-u cursor-pointer" href="#contact">Contact</a>
          </nav>

          <div className="col-span-6 md:col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] space-y-2">
            <a className="block link-u cursor-pointer" href="https://instagram.com/" target="_blank" rel="noreferrer noopener">Instagram</a>
            <a className="block link-u cursor-pointer" href="https://www.linkedin.com/" target="_blank" rel="noreferrer noopener">LinkedIn</a>
            <a className="block link-u cursor-pointer" href="https://read.cv/" target="_blank" rel="noreferrer noopener">Read.cv</a>
          </div>

          <div className="col-span-12 md:col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] md:text-right" style={{ color: "var(--bone)" }}>
            <div>York, Pennsylvania</div>
            <div className="mt-1" style={{ color: "var(--mist)" }}>Booking Spring 2026</div>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span>© {year} Entrepreneuria Design Studio. All rights, all rooms.</span>
          <span style={{ color: "var(--iridescent-c)" }}>
            Made carefully · &nbsp;Lake Oconee&apos;s waiting.
          </span>
        </div>
      </div>
    </footer>
  );
}
