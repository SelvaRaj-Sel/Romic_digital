import React, { createContext, useState, useEffect } from "react";

const Defaultcontext = createContext();

export const DefaultProvider = ({ children }) => {
    const [dark, setDark] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    useEffect(() => {
        document.body.style.background = dark ? "#080810" : "#FAFAF8";
        document.body.style.color = dark ? "#FAFAF8" : "#080819";
    }, [dark]);

    return (
        <Defaultcontext.Provider value={{ dark, setDark, scrolled, setScrolled, }}>
            {children}
        </Defaultcontext.Provider>
    );
};

export default Defaultcontext;