import React, { useState, useEffect, useContext } from 'react'
import { FaMoon } from "react-icons/fa";
import { MdWbSunny } from "react-icons/md";
import Defaultcontext from '../context/Default_context'

const Nav = () => {

    const { dark, setDark, scrolled, setScrolled } = useContext(Defaultcontext);

    const go = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };
    return (
        <nav
  className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-4 py-4 md:px-16 transition-all duration-300 ${
    scrolled
      ? "bg-gray-500/30 backdrop-blur-3xl shadow-lg"
      : "bg-transparent"
  }`}
>
  <p 
    className="font-bold text-xl md:text-2xl tracking-tight cursor-pointer"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  >
    Romic
  </p>

  <ul className="flex items-center gap-4 md:gap-10 list-none m-0 p-0">
    {["Services", "Portfolio", "Contact"].map((l) => (
      <li key={l}>
        <button
          onClick={() => go(l.toLowerCase())}
          className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 cursor-pointer bg-transparent border-none hover:text-[#D4852A]"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {l}
        </button>
      </li>
    ))}
  </ul>

  <button
    onClick={() => setDark((d) => !d)}
    className={`relative w-14 h-7 md:w-16 md:h-8 flex items-center rounded-full transition-all duration-300 ${
      dark ? "bg-[#D4852A]" : "bg-gray-300"
    }`}
  >
    <span
      className={`absolute left-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-white shadow-md transform transition-all duration-300 ${
        dark ? "translate-x-7 md:translate-x-8" : "translate-x-0"
      }`}
    >
      {dark ? (
        <FaMoon className="text-gray-600 text-xs md:text-sm" />
      ) : (
        <MdWbSunny className="text-[#D4852A] text-xs md:text-sm" />
      )}
    </span>
  </button>
</nav>
    )
}

export default Nav
