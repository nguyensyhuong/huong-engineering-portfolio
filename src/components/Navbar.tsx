import Link from "next/link";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-black/75 px-6 py-4 backdrop-blur-xl sm:px-10 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-[0.28em] text-white/90">
          NGUYEN SY HUONG
        </Link>

        <nav className="flex items-center gap-6 text-sm text-white/70">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition-colors hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
