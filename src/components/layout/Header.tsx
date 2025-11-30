import Link from "next/link";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#bookings", label: "Bookings" },
  { href: "#workflow", label: "Workflow" },
  { href: "#testimonials", label: "Trust" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan-400 text-ink font-bold">
            CB
          </span>
          <div>
            <p className="text-sm uppercase text-white/60">Craft Barber</p>
            <p className="text-lg text-white">Bookings</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/80 sm:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <a href="#bookings" className="btn btn-primary text-sm">
          Book now
        </a>
      </div>
    </header>
  );
}
