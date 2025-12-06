import React from "react";
import kisko from "../assets/partners/kisko.png";
import jollibeat from "../assets/partners/jollibeat.png";
import puregreen from "../assets/partners/puregreen.png";
import mangsinakal from "../assets/partners/mangsinakal.png";
import nyek from "../assets/partners/nyek.png";
import malasme from "../assets/partners/malasme.png";

const logos = [kisko, jollibeat, puregreen, mangsinakal, nyek, malasme];

const Partner = () => {
  return (
    <div className="bg-primary py-4 font-bold text-4xl text-white">
      <h1 className="max-w-screen-2xl mx-auto px-16 py-12">Our Partner</h1>

      {/* ✅ Scrolling wrapper */}
      <div className="overflow-hidden w-full">
        <div className="scrolling-track">
          <div className="flex gap-12">
            {[...logos, ...logos].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`partner-${index}`}
                className="w-90 h-auto flex-shrink-0 rounded-2xl"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partner;
