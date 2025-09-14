"use client";
import React, { useState } from "react";
import { NotusIcon, ToggleSideBarIcon, MoonIcon, SunIcon } from "./icons";
import { useTheme } from "next-themes";

type NavLink = {
  title: string;
  href: string;
};

const navlinks: NavLink[] = [
  {
    title: "Pricing",
    href: "/pricing",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Careers",
    href: "/careers",
  },
  {
    title: "Blogs",
    href: "/blogs",
  },
];

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  return (
    <nav className="h-20 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4">
        <a href="\" className="flex items-center gap-2 cursor-pointer">
          <NotusIcon className="dark:bg-neutral-100"/>
          <h1 className="text-2xl font-bold tracking-tighter dark:text-neutral-100">Notus</h1>
        </a>
        <div className="hidden md:flex items-center justify-between gap-10">
          {navlinks.map((link) => {
            return <NavItem key={link.title} item={link} />;
          })}
        </div>
        <div className="hidden md:flex items-center gap-4">
          {theme === "light" ? (
            <MoonIcon
              className="text-neutral-400 size-5"
              onClick={() => setTheme("dark")}
            />
          ) : (
            <SunIcon
              className="text-neutral-400 size-5"
              onClick={() => setTheme("light")}
            />
          )}
          <button className="px-6 py-2 rounded-xl bg-neutral-900 dark:bg-neutral-100 dark:text-black cursor-pointer">
            <span className="text-white font-semibold">Start building</span>
          </button>
        </div>

        {/* Mobile menu toggle icon - visible only on small screens */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 rounded-md shadow-md bg-whit cursor-pointer"
          >
            <ToggleSideBarIcon className="size-4 text-neutral-400" />
          </button>
        )}
      </div>
    </nav>
  );
};

const NavItem = ({ item }: { item: NavLink }) => {
  return (
    <a
      className="font-medium text-gray-600 transition duration-200 hover:text-neutral-900 dark:text-gray-300 dark:hover:text-neutral-300"
      href={item.href}
    >
      {item.title}
    </a>
  );
};

export default Navbar;
