import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Single-Origin Beans", href: "/beans" },
  { label: "Roasting Process", href: "/roasting" },
  { label: "Neighborhood Cafés", href: "/cafes" },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div>
          <h2 className="text-xl font-bold text-white">
            Roast<span className="text-amber-500">Craft</span>
          </h2>

          <p className="mt-3 max-w-xs text-xs leading-6 text-stone-400">
            Small-batch specialty coffee roasted in-house and served across
            three neighborhood cafés.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-[10px] font-bold tracking-widest text-white">
            EXPLORE
          </h3>

          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-stone-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-[10px] font-bold tracking-widest text-white">
            HOURS
          </h3>

          <div className="space-y-2 text-xs text-stone-400">
            <p>Mon – Fri: 7:00 AM – 6:00 PM</p>
            <p>Sat – Sun: 8:00 AM – 5:00 PM</p>
            <p>hello@roastcraft.coffee</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-stone-900 px-6 py-5 text-[10px] text-stone-500 md:flex-row">
        <p>© 2026 RoastCraft Coffee Roasters</p>
        <p>Built with Next.js App Router &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
