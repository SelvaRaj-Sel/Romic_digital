import React, { useContext } from 'react'
import { MdStarPurple500 } from "react-icons/md";
import Defaultcontext from '../context/Default_context';
import { FaLongArrowAltRight } from 'react-icons/fa';

const Service = () => {
    const datas = ["UI/UX Design", "Branding", "Web Development", "Digital Strategy", "Motion Design", "Product Design", "Creative Direction", "Visual Identity"];
    const services = [
        { id: 1, icon: "✦", title: "UI/UX Design", desc: "Human-centred interfaces that feel effortless. From wireframes to polished prototypes, we design with empathy and relentless precision." },
        { id: 2, icon: "⬡", title: "Web Development", desc: "Fast, accessible, pixel-perfect builds using modern stacks. Performance is a feature we never compromise on — ever." },
        { id: 3, icon: "◈", title: "Brand Identity", desc: "Logos, systems, and brand voices that stand apart. We craft identities that resonate deeply and scale across every touchpoint." },
        { id: 4, icon: "◎", title: "Digital Marketing", desc: "Strategy-led campaigns built to convert. SEO, content, and paid media working in perfect harmony with your visual identity." },
    ];

    const doubled = [...datas, ...datas];

    const { dark } = useContext(Defaultcontext)


    return (
        <>
            <section>
                {/* ANIMATION */}
                <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 15s linear infinite;
        }
           .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

                <div className="overflow-hidden py-3" style={{ background: "#D4852A" }}>
                    <div className="flex gap-12 whitespace-nowrap animate-marquee">
                        {doubled.map((item, i) => (
                            <span
                                key={i}
                                className="font-['Cormorant_Garamond'] font-semibold text-sm tracking-wider flex items-center gap-3">
                                {item}{" "}
                                <span className={`text-sm rounded-2xl ${dark ? "text-white" : "text-black"}`}>
                                    <MdStarPurple500 />
                                </span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section id="services" className={`px-6 md:px-16 py-18 scroll-mt-20 ${dark ? "" : "bg-gray-500/35 "}`}>

                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] mb-3 text-[#D4852A]" style={{ fontFamily: "'Outfit',sans-serif" }}>What We Do</p>
                    <h2 className="font-['Cormorant_Garamond'] font-bold leading-[1.06] tracking-tight mb-4" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
                        Services built for<br /><em className='text-[#D4852A]'>modern brands.</em>
                    </h2>
                    <p className="font-light text-base leading-relaxed max-w-md" style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}>
                        We don't do cookie-cutter. Every engagement is crafted to your context, goals, and audience.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {services.map((s, i) => (
                        <div key={s.id}
                            className={`relative rounded-2xl overflow-hidden p-10 cursor-pointer transition-colors duration-400  ${dark ? "bg-[#52381b] hover:bg-[#16162a]" : "bg-gray-400/35 hover:bg-[#a6a6b8]"}`}
                            >
                            {/* Number watermark */}
                            <span className={`absolute top-6 right-7 font-['Cormorant_Garamond'] font-bold select-none pointer-events-none text-7xl ${dark ? "" : ""}`}>0{s.id}</span>

                            {/* Icon */}
                            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-8 transition-all duration-400"
                                style={{ background: "rgba(212,133,42,0.1)", border: "1px solid rgba(212,133,42,0.2)" }}
                                onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,133,42,0.22)"; e.currentTarget.style.transform = "scale(1.1) rotate(6deg)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = "rgba(212,133,42,0.1)"; e.currentTarget.style.transform = ""; }}>
                                {s.icon}
                            </div>

                            <h3 className="font-['Cormorant_Garamond'] font-semibold text-2xl leading-tight mb-4" style={{ color: "#FAFAF8" }}>{s.title}</h3>
                            <p className="font-light text-sm leading-[1.85]" style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}>{s.desc}</p>
                            <span className="inline-block mt-6 text-lg transition-transform duration-300" style={{ color: "#D4852A" }}><FaLongArrowAltRight/></span>
                        </div>
                    ))}
                </div>

            </section>

        </>
    )
}

export default Service