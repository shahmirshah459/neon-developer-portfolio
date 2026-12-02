export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#07070f]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:text-left lg:px-10">
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-[0.08em] text-white whitespace-nowrap shrink-0"
        >
          NEON<span className="text-[#a56aff]">.</span>
        </a>

        <p className="text-xs text-slate-400">Designed with creativity. Built with passion.</p>

        <p className="text-xs text-slate-500 tabular-nums">© {currentYear} Neon Portfolio</p>
      </div>
    </footer>
  );
}
