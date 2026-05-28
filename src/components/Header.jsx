export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant flex justify-between items-center px-container-padding h-14">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-2xl">language</span>
        <h1 className="text-display-lg text-primary tracking-tight">NaijaSpeaks</h1>
      </div>
      <button className="text-primary hover:bg-surface-container-low p-2 rounded-full transition-colors active:scale-95 duration-150">
        <span className="material-symbols-outlined">account_circle</span>
      </button>
    </header>
  )
}
