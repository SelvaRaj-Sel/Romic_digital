import React, { useState, useContext } from "react";
import Defaultcontext from "../context/Default_context";
import { FaXTwitter, FaDribbble, FaLinkedin, FaBehance } from "react-icons/fa6";

const Contact = () => {

    const { dark } = useContext(Defaultcontext);

    const socials = [
        { id: "twitter", icon: <FaXTwitter /> },
        { id: "dribbble", icon: <FaDribbble /> },
        { id: "linkedin", icon: <FaLinkedin /> },
        { id: "behance", icon: <FaBehance /> }
    ];

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact"
            className={`relative px-6 md:px-16 py-4 overflow-hidden scroll-mt-20 ${dark ? "" : "bg-gray-500/35"}`}
        >

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                {/* LEFT SIDE */}
                <div className="">

                    <p
                        className="text-xs font-semibold uppercase tracking-[0.22em] mb-3 text-[#D4852A]"
                        style={{ fontFamily: "'Outfit',sans-serif" }}
                    >
                        Get In Touch
                    </p>

                    <h2
                        className="font-['Cormorant_Garamond'] font-bold leading-[1.06] tracking-tight mb-4"
                        style={{
                            fontSize: "clamp(2.4rem,5vw,4.2rem)",
                        }}
                    >
                        Let's build something <br />
                        <em className="text-[#D4852A]">remarkable.</em>
                    </h2>

                    <p
                        className="font-light text-base leading-relaxed max-w-sm"
                        style={{ fontFamily: "'Outfit',sans-serif" }}
                    >
                        Have a project in mind? We'd love to hear about it.
                    </p>

                    {/* Contact Info */}
                    <div className="mt-10 flex flex-col gap-6">
                        {[
                            ["Email", "romic@design.co"],
                            ["Studio", "Chennai · coimbatore · Madurai"],
                            ["Response", "Within 24 hours"]
                        ].map(([k, v]) => (
                            <div key={k}>
                                <p
                                    className="text-[0.67rem] font-medium uppercase tracking-[0.18em] mb-0.5"
                                    style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
                                >
                                    {k}
                                </p>

                                <p
                                    className={`font-['Cormorant_Garamond'] text-lg ${dark ? "" : "text-[#030303]"}`}
                                >
                                    {v}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* links */}
                    <div className="mt-10 flex gap-5 flex-wrap">
                        {socials.map((s) => (
                            <a
                                key={s.id}
                                className="text-2xl hover:text-[#D4852A]"                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE (FORM) */}
                <div className="flex flex-col gap-6">

                    {/* Name */}
                    <div className="px-2">
                        <label
                            className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] mb-2"
                            style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
                        >
                            Full Name
                        </label>

                        <input
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 rounded border border-[#2a2a3a] bg-transparent text-white placeholder-[#6B6B8A] transition-all duration-300 hover:border-[#D4852A] focus:border-[#D4852A] outline-none"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Email */}
                    <div className="px-2">
                        <label
                            className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] mb-2"
                            style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
                        >
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded border border-[#2a2a3a] bg-transparent text-white placeholder-[#6B6B8A] transition-all duration-300 hover:border-[#D4852A] focus:border-[#D4852A] outline-none"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Subject */}
                    <div className="px-2">
                        <label
                            className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] mb-2"
                            style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
                        >
                            Subject
                        </label>

                        <input
                            placeholder="Enter subject"
                            className="w-full px-4 py-3 rounded border border-[#2a2a3a] bg-transparent text-white placeholder-[#6B6B8A] transition-all duration-300 hover:border-[#D4852A] focus:border-[#D4852A] outline-none"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Message */}
                    <div className="px-2">
                        <label
                            className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] mb-2"
                            style={{ color: "#6B6B8A", fontFamily: "'Outfit',sans-serif" }}
                        >
                            Message
                        </label>

                        <textarea
                            placeholder="Write your message..."
                            rows="5"
                            className="w-full px-4 py-3 rounded border border-[#2a2a3a] bg-transparent text-white placeholder-[#6B6B8A] transition-all duration-300 hover:border-[#D4852A] focus:border-[#D4852A] outline-none resize-none"
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Button */}
                    <button
                        className="w-full py-4 rounded text-sm font-semibold tracking-wide transition-all duration-300 mt-2 hover:opacity-90"
                        style={{
                            background: "#D4852A",
                            color: "#080810",
                            border: "none",
                            fontFamily: "'Outfit',sans-serif",
                            cursor: "pointer"
                        }}
                    >
                        Send Message →
                    </button>

                </div>
            </div>

        </section >
    );
};

export default Contact;