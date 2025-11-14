import React from "react";
import { Card, CardContent } from "../../../components/ui/card";
import { clientPhotos } from "../../../constants";

export const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-16">
        <h2 className="text-center font-['Roboto',Helvetica] font-semibold text-black text-[40px] mb-4">
          WHAT OUR CLIENT SAYS ?
        </h2>
        <p className="text-center font-['Poppins',Helvetica] font-light text-[#292929] text-[15px] mb-20">
          Every partnership we build begins with understanding and ends with
          impact.
        </p>

        <div className="relative max-w-[1100px] mx-auto h-[500px]">
          <div className="absolute top-[40px] left-[35px] w-[67px] h-[67px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-84.png"
            />
          </div>

          <div className="absolute top-[-10px] left-[172px] w-[82px] h-[82px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-86.png"
            />
          </div>

          <div className="absolute top-[-40px] left-[336px] w-[97px] h-[97px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-88.png"
            />
          </div>

          <div className="absolute top-[-60px] left-1/2 transform -translate-x-1/2 w-[112px] h-[112px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-90.png"
            />
          </div>

          <div className="absolute top-[-40px] right-[336px] w-[97px] h-[97px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-89.png"
            />
          </div>

          <div className="absolute top-[-10px] right-[172px] w-[82px] h-[82px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-87.png"
            />
          </div>

          <div className="absolute top-[40px] right-[35px] w-[67px] h-[67px]">
            <img
              className="w-full h-full object-cover rounded-full"
              alt="Client"
              src="/ellipse-85.png"
            />
          </div>

          <Card className="absolute top-[140px] left-1/2 transform -translate-x-1/2 w-[804px] bg-[#e5e5e5] rounded-[30px] shadow-none border-0">
            <CardContent className="px-16 py-12">
              <p className="font-['Poppins',Helvetica] font-light text-black text-base text-center leading-[30px]">
                Working with Inteloite Technologies was a truly seamless and
                rewarding experience. The team's creativity, professionalism,
                and attention to every detail turned our vision into reality and
                made our project a complete success. Their dedication and timely
                communication made the entire process smooth and inspiring.
              </p>
            </CardContent>
          </Card>

          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex justify-center gap-3">
            {Array(7)
              .fill(0)
              .map((_, index) => (
                <div
                  key={index}
                  className={`w-[18px] h-[18px] rounded-[9px] ${
                    index === 0
                      ? "bg-[#2a2a2a]"
                      : "border-2 border-solid border-[#2a2a2a]"
                  }`}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};
