import Link from "next/link";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    name: "Scan",
    path: "/",
  },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-blue-600 transition-colors hover:text-blue-700"
        >
          OG OpenGraph
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button>Button</Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
