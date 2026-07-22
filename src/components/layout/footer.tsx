import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All Products" },
      { href: "/new-arrivals", label: "New Arrivals" },
      { href: "/best-sellers", label: "Best Sellers" },
      { href: "/sale", label: "Sale" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/brands", label: "Brands" },
      { href: "/collections", label: "Collections" },
      { href: "/vendor", label: "Sell With Us" },
      { href: "/support", label: "Support" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/profile", label: "Profile" },
      { href: "/orders", label: "Orders" },
      { href: "/wishlist", label: "Wishlist" },
      { href: "/auth/login", label: "Sign In" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-[var(--primary)] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-6">
        <div>
          <p className="font-display text-3xl">
            TRENDY <span className="text-[var(--accent)]">CLOSET</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            A premium fashion-tech marketplace for modern lifestyles — curated
            collections, AI styling, and seamless global commerce starting from Ghana.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              {column.title}
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
          <p>© {new Date().getFullYear()} Trendy Closet. All rights reserved.</p>
          <p>Paystack · Flutterwave · Stripe · Secure Checkout</p>
        </div>
      </div>
    </footer>
  );
}
