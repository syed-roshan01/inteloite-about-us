import React from "react";
import { footerSections, socialIcons } from "../../../constants";

export const Footer = () => {
  return (
    <footer className="relative bg-black text-white py-16">
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        alt="Grid"
        src="/grid.png"
      />

      <div className="container mx-auto px-16 relative z-10">
        <div className="flex justify-between items-start mb-16">
          <div>
            <img
              className="w-[248px] h-[65px] object-cover mb-8"
              alt="Frame"
              src="/frame-60-4.png"
            />
            <div className="flex gap-4">
              {socialIcons.map((icon, index) => (
                <img
                  key={index}
                  className="w-[30px] h-[30px] object-cover cursor-pointer hover:opacity-70 transition-opacity"
                  alt={icon.alt}
                  src={icon.src}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-12">
            {footerSections.map((section, index) => (
              <div key={index}>
                <h4 className="font-['Poppins',Helvetica] font-semibold text-white text-[11px] mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="font-['Poppins',Helvetica] font-normal text-[#b0b0b0] text-[10px] hover:text-white transition-colors cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#444] pt-6 flex justify-between items-center">
          <div className="font-['Poppins',Helvetica] font-normal text-[#b0b0b0] text-[10px]">
            © 2025 Inteloite Technologies Private Limited. All rights reserved.
          </div>
          <div className="font-['Poppins',Helvetica] font-normal text-[#b0b0b0] text-[10px] flex gap-8">
            <span className="cursor-pointer hover:text-white transition-colors">
              Privacy Policy
            </span>
            <span className="cursor-pointer hover:text-white transition-colors">
              Terms of Use
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
