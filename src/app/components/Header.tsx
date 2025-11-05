"use client";
import Link from "next/link";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import CartModal from "./CartModal";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="bg-[#101010] text-white px-6 lg:px-20 py-6 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link
            href="/"
            className="text-2xl font-bold uppercase tracking-widest"
          >
            audiophile
          </Link>

          <nav className="hidden lg:flex gap-8 text-sm font-semibold uppercase tracking-widest">
            <Link href="/">Home</Link>
            <Link href="/headphones">Headphones</Link>
            <Link href="/speakers">Speakers</Link>
            <Link href="/earphones">Earphones</Link>
          </nav>

          <button onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={24} />
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="lg:hidden bg-[#1a1a1a] p-4 text-sm flex flex-col gap-2">
          <Link href="/">Home</Link>
          <Link href="/headphones">Headphones</Link>
          <Link href="/speakers">Speakers</Link>
          <Link href="/earphones">Earphones</Link>
        </div>
      )}

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
