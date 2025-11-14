import React from "react";
import { services } from "../../../constants";

export const WhatWeOffer = () => {
  return (
    <section className="py-20 bg-[#f4f4f4]">
      <div className="container mx-auto px-16">
        <h2 className="text-center font-['Roboto',Helvetica] font-semibold text-black text-[40px] mb-4">
          WHAT WE OFFER
        </h2>
        <p className="text-center font-['Poppins',Helvetica] font-light text-[#292929] text-[15px] mb-16">
          We provide end-to-end digital solutions — from concept to code.
        </p>

        <div className="grid grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="font-['Roboto',Helvetica] font-semibold text-black text-5xl leading-tight mb-8">
              Empowering Businesses with Digital Solutions
            </h3>
            <p className="font-['Poppins',Helvetica] font-light text-black text-xl leading-relaxed">
              From design to development, we craft seamless digital experiences
              that inspire growth, fuel innovation, and help brands make a
              lasting impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-[60px] h-[60px] bg-white rounded-[30px] border border-solid border-black flex items-center justify-center flex-shrink-0">
                  <img
                    className="w-[30px] h-[30px]"
                    alt={service.title}
                    src={service.icon}
                  />
                </div>
                <div className="font-['Poppins',Helvetica] font-light text-black text-[15px]">
                  {service.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
