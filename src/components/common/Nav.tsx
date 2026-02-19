import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/builder", label: "Lineup Builder" },
  { href: "/war", label: "Playing XI War" },
  { href: "/about", label: "About" },
];

export const Nav = () => (
  <header className="border-b border-slate-700/40 bg-slate-900/70 backdrop-blur">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <Link href="/" className="text-lg font-semibold text-cyan-300">
        XI War
      </Link>
      <ul className="flex flex-wrap gap-4 text-sm text-slate-200">
        {links.map((link) => (
          <li key={link.href}>
            <Link className="rounded px-2 py-1 hover:bg-slate-700/60" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);
