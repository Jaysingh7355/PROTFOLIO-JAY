import React from "react";
import Container from "@/Components/Container";
import { title } from "process";
import Link from "next/link";

const Navbar = () => {
  const NavItems = [
    { title: "Home", href: "/about" },
    {
      title: "Project",
      href: "/projects",
    },

    {
      tittle: "contact",
      href: "/contact",
    },
    {
      tittle: "about",
      href: "/about",
    },
    {
      tittle: "blog",
      href: "/blog",
    },
  ];

  return (
    <Container>
      <nav className="sticky top-0 z-50 hidden border-b border-gray-200 bg-white/80 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
          {/* Logo / Name */}
          <Link href="/" className="text-xl font-semibold">
            Jay Singh
          </Link>

          {/* Menu Links */}
          <ul className="flex space-x-10 font-medium text-gray-800">
            {NavItems.map((link) => (
              <li key={link.tittle}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-blue-500"
                >
                  {link.tittle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;
