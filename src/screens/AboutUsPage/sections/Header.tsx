import React from "react";
import { Button } from "../../../components/ui/button";
import { navigationItems } from "../../../constants";

export const Header = () => {
  return (
    <header className="sticky top-8 z-50 mx-auto mt-8 w-[95%] max-w-[1360px] h-[86px] bg-white rounded-[100px] shadow-[0px_4px_4px_#4d4d4d40,inset_0px_4px_4px_#a4a4a440] flex items-center px-6">
      <img
        className="w-[183px] h-12 object-cover"
        alt="Frame"
        src="/frame-60-4.png"
      />

      <nav className="flex-1 flex justify-center gap-[80px] items-center">
        {navigationItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="font-['Roboto',Helvetica] font-normal text-black text-base hover:opacity-70 transition-opacity"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <Button className="w-[183px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(38,38,38,1)_0%,rgba(50,50,50,1)_100%)] font-['Roboto',Helvetica] font-semibold text-white text-base relative overflow-hidden">
        <img
          className="absolute left-0 w-[71.5px] h-[62px]"
          alt="Rectangle"
          src="/rectangle-8.svg"
        />
        <span className="relative z-10">Book a Meeting</span>
        <img
          className="absolute right-2 w-5 h-5"
          alt="Arrow"
          src="/mingcute-right-line.svg"
        />
      </Button>
    </header>
  );
};
