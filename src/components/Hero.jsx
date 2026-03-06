import React, { useContext } from "react";
import { motion } from "framer-motion";
import bgimage from "../assets/heroimage-1.jpg";
import Defaultcontext from "../context/Default_context";
import "../index.css"

const Hero = () => {
 
    const {dark, }= useContext(Defaultcontext)
  const container = {
   hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1, 
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1 } }
  };

  return (
    <section
      className="relative flex mt-1 px-6 md:px-16 py-20 bg-cover  bg-center"
      style={{ backgroundImage: `url(${bgimage})`, height:"900px"}}
    >

      {/* overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-2xl pt-20"
      >

        {/* Badge */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.18em] mb-8 bg-[#D4852A]/10 border border-[#D4852A]/30 text-[#D4852A]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4852A] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4852A]"></span>
          </span>
          Award-winning Design Studio
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-serif leading-[1.05] tracking-tight mb-6"
        >
          We craft <br />
          <span className="text-[#D4852A] italic">bold</span> digital <br />
          experiences.
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={item}
          className="text-gray-300 max-w-xl mb-10"
        >
          Romic is a boutique design agency transforming ambitious brands into
          unforgettable visual stories — built to move, built to last.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={item} className="flex gap-4">
          <button className="px-6 py-3 bg-[#D4852A] text-black font-semibold rounded-md hover:opacity-90 transition">
            Start a Project →
          </button>

          <button className={`px-6 py-3 border border-white/20 rounded-md hover:border-white transition ${
    dark
      ? "bg-gray-500/30 backdrop-blur-3xl shadow-lg"
      : "bg-transparent"
  }`}>
            View Work
          </button>
        </motion.div>

      </motion.div>

     </section>
  );
};

export default Hero;