"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "Hem" },
    { href: "/About", label: "Om Oss" },
  //  { href: "/Services", label: "Tjänster" },
    { href: "/Pricing", label: "Tjänster / Prisner" },
   // { href: "/Gallery", label: "Galleri" },
    { href: "/Contact", label: "Kontakt" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
        <Link
  href="/"
  className="flex items-center space-x-2 cursor-pointer group"
  onClick={() => setIsMenuOpen(false)}
>
  <Image
    src="/logo3cist.png"
    alt="Logo"
    width={60}
    height={60}
    className="transition-transform duration-300 group-hover:rotate-12"
  />

  <div className="flex flex-col leading-tight items-center justify-center">
    <span className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-green-600 bg-clip-text text-transparent">
      Nordic Pearl AB
    </span>
    <span className="text-md font-light tracking-wide text-center text-gray-500">
      - Städning -
    </span>
  </div>
</Link>


          {/* Desktop menu */}
          <div className="hidden md:flex space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive(item.href)
                    ? "bg-blue-900 text-white shadow-lg"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive(item.href)
                    ? "bg-blue-900 text-white"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
