import React, { useContext } from "react";
import branding from "../assets/branding.jpg";
import branding1 from "../assets/branding1.jpg";
import uiux from "../assets/uiux.jpg";
import webdev from "../assets/webdev.jpg";
import marketing from "../assets/marketting.jpg";
import dashboard from "../assets/dashboard.jpg";
import Defaultcontext from "../context/Default_context";

const Portfolio = () => {

  const {dark} = useContext(Defaultcontext)

  const Projects = [
    { id: 1, tag: "Branding", title: "Noir Collective", emoji: "◈", bg: branding },
    { id: 2, tag: "UI/UX", title: "Helios Dashboard", emoji: "⬡", bg: dashboard },
    { id: 3, tag: "Web Dev", title: "Solstice eComm", emoji: "✦", bg: webdev },
    { id: 4, tag: "Marketing", title: "Drift Campaign", emoji: "◎", bg: marketing },
    { id: 5, tag: "Branding", title: "Vessel Identity", emoji: "△", bg: branding1 },
    { id: 6, tag: "UI/UX", title: "Apex Mobile App", emoji: "□", bg: uiux }
  ];

  return (
    <section id="portfolio"
      className= {`px-6 md:px-16 py-20 scroll-mt-20 ${dark ? "" : "bg-gray-500/35"}`}
      
    >

      {/* Hover Animation */}
      <style>
        {`
        .port-thumb{
          transition: transform 0.6s ease;
        }

        .port-item:hover .port-thumb{
          transform: scale(1.08);
        }
        `}
      </style>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">

        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em] mb-3"
            style={{ color: "#D4852A", fontFamily: "'Outfit',sans-serif" }}
          >
            Our Work
          </p>

          <h2
            className="font-['Cormorant_Garamond'] font-bold leading-[1.06] tracking-tight"
            style={{
              fontSize: "clamp(2.4rem,5vw,4.2rem)",
              color: "#FAFAF8"
            }}
          >
            Selected <br />
            <em style={{ color: "#D4852A" }}>projects.</em>
          </h2>
        </div>

        <p
          className="font-light text-base leading-relaxed max-w-xs"
          style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
        >
          A curated selection spanning industries, mediums, and ambitions.
        </p>

      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

        {Projects.map((p) => (
          <div
            key={p.id}
            className="port-item relative overflow-hidden rounded-lg hover:shadow-3xl"
            style={{ height: "350px", width:"" , cursor: "pointer" }}
          >

            {/* Background Image */}
            <div
              className="port-thumb absolute inset-0 h-full bg-cover hover:shadow-2xl"
              style={{
                backgroundImage: `url(${p.bg})`,
                
                backgroundPosition: "center"
              }}
            />
            <div
              className="absolute inset-0 flex flex-col justify-end p-6 hover:shadow-2xl"
              style={{
                background:
                  "linear-gradient(to top,rgba(8,8,16,0.92) 0%,transparent 65%)"
              }}
            >

              <span
                className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-1"
                style={{ color: "#D4852A", fontFamily: "'Outfit',sans-serif" }}
              >
                {p.tag}
              </span>

              <h3
                className="font-['Cormorant_Garamond'] font-semibold text-lg leading-tight"
                style={{ color: "#FAFAF8" }}
              >
                {p.title}
              </h3>

              <span
                className="text-xs font-medium mt-2"
                style={{ color: "rgba(212,133,42,0.85)" }}
              >
                View Case Study →
              </span>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Portfolio;