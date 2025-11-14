import React from "react";
import { Card, CardContent } from "../../../components/ui/card";
import { whyChooseUsCards } from "../../../constants";

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-16">
        <h2 className="text-center font-['Roboto',Helvetica] font-semibold text-black text-[40px] mb-4">
          WHY CHOOSE US ?
        </h2>
        <p className="text-center font-['Poppins',Helvetica] font-light text-[#292929] text-[15px] mb-16">
          Where expertise meets creativity — building the future together.
        </p>

        <div className="grid grid-cols-4 gap-8">
          {whyChooseUsCards.map((card, index) => (
            <Card key={index} className="relative w-full h-[470px] bg-transparent rounded-[30px] shadow-none border-0 overflow-hidden">
              <CardContent className="p-0 h-full relative">
                <img
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Background"
                  src={card.bgImage}
                />
                <div className="relative z-10 p-6">
                  <h3
                    className={`font-['Roboto',Helvetica] font-semibold ${
                      card.isDark ? "text-white" : "text-black"
                    } text-xl mb-4 leading-tight`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`font-['Poppins',Helvetica] font-light ${
                      card.isDark ? "text-white" : "text-black"
                    } text-sm leading-relaxed mb-8`}
                  >
                    {card.description}
                  </p>
                  <div className="space-y-4">
                    {card.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start gap-2"
                      >
                        <img
                          className="w-8 h-8 flex-shrink-0 mt-0.5"
                          alt="Check"
                          src="/hugeicons-tick-double-02.svg"
                        />
                        <span
                          className={`font-['Poppins',Helvetica] font-light ${
                            card.isDark ? "text-white" : "text-black"
                          } text-sm leading-snug`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
