"use client";

import Image from "next/image";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import Logo from "../Logo/Logo";
import { usePathname } from "next/navigation";
import { FiMail, FiPhone } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaRedditAlien,
} from "react-icons/fa6";

const drts = "https://drts.us/";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClick}
            className={[
              "grid px-3 py-2 text-sm transition-colors",
              active ? "text-white" : "text-white/80 hover:text-white",
            ].join(" ")}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#002F49] text-white">
      {/* CONTENEDOR PRINCIPAL, MISMO ANCHO QUE EL RESTO DE LA PÁGINA */}
      <div className="mx-auto py-12">
        {/* CTA SUPERIOR */}
        <section className="flex flex-col md:flex-row md:justify-between gap-6 mb-12 px-4 md:px-16">
          <div>
            <h2 className="mt-2 font-semibold leading-[1.2] text-xl md:text-[28px] font-outfit">
              Ready to Simplify Your Life &amp; Business?
            </h2>
            <p className="mt-4 text-sm  leading-[20px] text-white/90 lg:w-[60%]">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod Ut wisi enim ad minim venia
            </p>
          </div>

          <div className="mt-2 md:mt-0 flex items-center relative ">
            <div
              className="w-64 h-52 -left-14  -bottom-8 absolute z-10"
              style={{ backgroundImage: 'url("/Pattern.png")' }}
            />
            <button className="z-20 uppercase flex w-44 py-3 px-4 rounded-md items-center justify-between font-inter bg-[#3B82F6] text-white hover:brightness-105 cursor-pointer">
              get started
              <IoMdArrowForward size={20} />
            </button>
          </div>
        </section>

        <section className="border-t border-[#FECA39] mt-12 py-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:px-16">
          <div>
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-white/85 max-w-md">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod Ut wisi enim ad minim venia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="text-[#FECA39] font-medium text-xs uppercase tracking-[0.25em]">
                Quick Links
              </h3>
              <div className="mt-4 uppercase space-y-1">
                <NavLinks />
              </div>
            </div>

            <div>
              <h3 className="text-[#FECA39] font-medium text-xs uppercase tracking-[0.25em]">
                Contact Info
              </h3>
              <div className="mt-4 space-y-2 text-sm text-white/85">
                <div className="flex items-center gap-2">
                  <FiMail className="text-[#FECA39]" />
                  <span>Email address</span>
                </div>
                <p className="pl-6">info@precisionops.com</p>

                <div className="mt-3 flex items-center gap-2">
                  <FiPhone className="text-[#FECA39]" />
                  <span>Phone number</span>
                </div>
                <p className="pl-6">123-456-7890</p>
              </div>
            </div>

            <div>
              <h3 className="text-[#FECA39] font-medium text-xs uppercase tracking-[0.25em]">
                Social Links
              </h3>
              <div className="mt-4 flex gap-4 text-white/80">
                <Link
                  href="#"
                  aria-label="Facebook"
                  className="hover:text-white"
                >
                  <FaFacebookF />
                </Link>
                <Link
                  href="#"
                  aria-label="Instagram"
                  className="hover:text-white"
                >
                  <FaInstagram />
                </Link>
                <Link href="#" aria-label="X" className="hover:text-white">
                  <FaXTwitter />
                </Link>
                <Link href="#" aria-label="Reddit" className="hover:text-white">
                  <FaRedditAlien />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between border-t border-white/10 pt-4 text-xs text-white/60 gap-2 px-4 md:px-16">
          <p>
            2025 – <Link href={drts}>Development Real Time Strategy</Link> | All rights reserved
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
