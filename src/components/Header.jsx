import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Certification", href: "#certification" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ];

  const scrollToSection = (href) => {
    setMenuOpen(false);

    const element = document.querySelector(href);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className="
      sticky top-0 z-50
      backdrop-blur-md
      bg-[#030b1f]/70
      border-b border-cyan-500/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <div
          className="
          text-white
          text-2xl md:text-3xl
          font-black
          cursor-pointer
          select-none"
        >
          MY PORTOFOLIO<span className="text-cyan-400">.</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex gap-8">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="
                  relative
                  text-gray-300
                  hover:text-white
                  transition-colors
                  duration-300
                  group"
                >
                  {item.name}

                  {/* Underline Animation */}
                  <span
                    className="
                    absolute
                    left-0
                    -bottom-1
                    h-[2px]
                    w-0
                    bg-cyan-400
                    transition-all
                    duration-300
                    group-hover:w-full"
                  />
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => scrollToSection("#contact")}
            className="
            px-6 py-2.5
            rounded-xl
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            font-semibold
            transition-all
            hover:scale-105"
          >
            Contact Me
          </button>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`
        fixed top-0 right-0
        h-full w-80
        bg-[#111827]
        border-l border-cyan-500/10
        z-50
        px-8 py-6
        flex flex-col
        transition-transform
        duration-300
        md:hidden
        ${
          isMenuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }
      `}
      >
        <button
          className="self-end text-white mb-10"
          onClick={() => setMenuOpen(false)}
        >
          <X size={32} />
        </button>

        <ul className="flex flex-col gap-8">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => scrollToSection(item.href)}
                className="
                text-white
                text-xl
                font-semibold
                hover:text-cyan-400
                transition-colors"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollToSection("#contact")}
          className="
          mt-10
          bg-cyan-500
          hover:bg-cyan-600
          text-white
          py-4
          rounded-xl
          text-lg
          font-semibold
          transition-all"
        >
          Contact Me
        </button>
      </div>
    </header>
  );
};

export default Header;