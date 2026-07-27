export function Footer() {
  return (
    <footer className="section-container border-t border-slate-200/70 dark:border-slate-800/80 py-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
      <p>© {new Date().getFullYear()} Sarah Fix. All rights reserved.</p>
      <p className="flex items-center gap-2">
        <span className="inline-flex h-1.5 w-6 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400" />
        <span>Designed as a narrative cover letter.</span>
      </p>
    </footer>
  );
}

