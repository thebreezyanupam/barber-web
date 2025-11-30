export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-ink/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
        <p>Craft Barber • Modern chair-side booking</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">
            Instagram
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
          <a href="#" className="hover:text-white">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
