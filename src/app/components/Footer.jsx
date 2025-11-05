"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#101010] text-white px-6 lg:px-20 py-12 mt-24">
      <div className="max-w-6xl mx-auto flex flex-col items-center lg:items-start">
        {/* Logo */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-widest uppercase">
            audiophile
          </h2>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col lg:flex-row gap-4 lg:gap-8 mb-8 text-sm font-semibold uppercase tracking-widest">
          <Link href="/" className="hover:text-[#D87D4A] transition-colors">
            Home
          </Link>
          <Link
            href="/headphones"
            className="hover:text-[#D87D4A] transition-colors"
          >
            Headphones
          </Link>
          <Link
            href="/speakers"
            className="hover:text-[#D87D4A] transition-colors"
          >
            Speakers
          </Link>
          <Link
            href="/earphones"
            className="hover:text-[#D87D4A] transition-colors"
          >
            Earphones
          </Link>
        </nav>

        {/* Description */}
        <p className="text-center lg:text-left text-white/60 max-w-2xl leading-relaxed mb-12">
          Audiophile is an all-in-one stop to fulfill your audio needs. We’re a
          small team of music lovers and sound specialists who are devoted to
          helping you get the most out of personal audio. Come and visit our
          demo facility – we’re open 7 days a week.
        </p>

        {/* Footer Bottom Row */}
        <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-6">
          {/* Copyright */}
          <p className="text-white/50 text-sm">
            Copyright 2025. All Rights Reserved
          </p>

          {/* Social icons */}
          <div className="flex gap-6">
            <Link
              href="#"
              aria-label="Facebook"
              className="hover:text-[#D87D4A]"
            >
              <Facebook size={20} />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="hover:text-[#D87D4A]"
            >
              <Twitter size={20} />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="hover:text-[#D87D4A]"
            >
              <Instagram size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
