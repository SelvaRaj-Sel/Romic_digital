import React, { useState, useEffect, useContext } from 'react'
import { FaMoon } from "react-icons/fa";
import { MdWbSunny } from "react-icons/md";
import Defaultcontext from '../context/Default_context'

const Nav = () => {

    const { dark, setDark, scrolled, setScrolled } = useContext(Defaultcontext);


    return (
        <nav
  className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-6 md:px-16 transition-all duration-300 ${
    scrolled
      ? "bg-gray-500/30 backdrop-blur-3xl shadow-lg"
      : "bg-transparent"
  }`}
>
            <p className='font-bold text-2xl tracking-tight'>Romic</p>

            <ul className="hidden md:flex gap-10 list-none m-0 p-0">
                {["Services", "Portfolio", "Contact"].map((l) => (
                    <li key={l}>
                        <button onClick={() => go(l.toLowerCase())}
                            className="text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 cursor-pointer bg-transparent border-none hover:text-[#D4852A]"
                            style={{ color: "", fontFamily: "'Outfit', sans-serif" }}
                        >{l}</button>
                    </li>
                ))}
            </ul>

            <button
                onClick={() => setDark(d => !d)}
                className={`relative w-16 h-8 flex items-center rounded-full transition-all duration-300 
    ${dark ? "bg-[#D4852A]" : "bg-gray-300"}`}>
                <span
                    className={`absolute left-1 flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-md transform transition-all duration-300
      ${dark ? "translate-x-8" : "translate-x-0"}`}>
                    {dark ? (
                        <FaMoon className="text-gray-600 text-sm" />
                        
                    ) : (
                        <MdWbSunny className="text-[#D4852A] text-sm" />
                    )}
                </span>
            </button>
        </nav>
    )
}

export default Nav