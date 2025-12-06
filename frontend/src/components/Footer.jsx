import React from "react";
import Lift_Logo from "../assets/Logo LIFT.svg";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import vector from "../assets/vector.svg";

const Footer = () => {
  return (
    <footer className="bg-primary text-white font-brown">
      <div className="max-w-screen-2xl mx-auto px-16">
        {/* First Row */}
        <div className="py-12 grid grid-cols-[2fr_1fr_1fr_1fr] mb-4">
          {/* Column 1 */}
          <div className="flex flex-col items-start">
            <img src={Lift_Logo} alt="Lift Logo" className="w-auto h-12 mb-4" />
            <div>
              <div className="flex space-x-8 mb-32">
                <a href="">Facebook</a>
                <a href="">Instagram</a>
                <a href="">LinkedIn</a>
                <a href="">Pinterest</a>
              </div>
              <p className="font-bold text-xl mb-8">
                Wir holten dich auf dem laufended
              </p>
              <button className="flex items-center gap-2 text-white mb-4">
                Deine E-Mail Adresse{" "}
                <img
                  src={vector}
                  alt="Lift Logo"
                  className="w-auto h-5 ml-42"
                ></img>
              </button>
              <div className="h-[0.5px] w-90 bg-white/20 my-6" />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-start pt-16">
            <div className="font-bold mb-4">Quick links</div>
            <p className="text-sm mb-6">So gehts</p>
            <p className="text-sm mb-6">Erfohrung</p>
            <p className="text-sm mb-6">Aligner</p>
            <p className="text-sm mb-6">Preise</p>
            <p className="text-sm mb-6">Standorte</p>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col items-start pt-16">
            <div className="font-bold mb-4">News</div>
            <p className="text-sm mb-6">Blog</p>
            <p className="text-sm mb-6">FAQ</p>
            <p className="text-sm mb-6">Lift Media</p>
            <p className="text-sm mb-6">Offene Stellen</p>
            <p className="text-sm mb-6">Presse kit</p>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col items-start pt-16">
            <div className="font-bold mb-4">Behandlung</div>
            <p className="text-sm mb-6">Gratis Termin</p>
            <p className="text-sm mb-6">Freunde einladen</p>
            <p className="text-sm mb-6">Patienteninformationen</p>
          </div>
        </div>

        {/* Second Row */}
        <div className="py-4 grid grid-cols-[4fr_1fr_1fr_1fr_1fr] gap-2">
          <div>
            <p className="flex items-center text-sm text-white">
              <MdCopyright className="w-4 h-4 mr-1" />
              2020 Lift Media. All rights reserved.
            </p>
          </div>
          <div>Dateenschutz</div>
          <div>Impressum</div>
          <div>Cookie Policy</div>
          <div>AGBs</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
