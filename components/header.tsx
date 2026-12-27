"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Beans", href: "/beans" },
  { label: "Roasting", href: "/roasting" },
  { label: "Cafés", href: "/cafes" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-10 border-b border-stone-800 bg-stone-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          Roast<span className="text-amber-500">Craft</span>
        </Link>

        <nav className="flex items-center gap-8">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 pb-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-amber-500 text-amber-400"
                    : "border-transparent text-stone-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
