import React from "react";
import { teamMembers } from "../../../constants";

export const Team = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-16">
        <h2 className="text-center font-['Roboto',Helvetica] font-semibold text-black text-[40px] mb-4">
          MEET OUR TEAM
        </h2>
        <p className="text-center font-['Poppins',Helvetica] font-light text-[#292929] text-[15px] mb-16">
          Where passion meets purpose — the people behind the innovation.
        </p>

        <div className="flex gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="relative">
              {member.isLarge ? (
                <div className="relative">
                  <img
                    className="w-[458px] h-[454px] rounded-[30px] object-cover"
                    alt={member.name}
                    src={member.image}
                  />
                  <div className="absolute bottom-0 left-0 w-full h-[105px] bg-[#f4f4f4] rounded-[30px] flex flex-col items-center justify-center">
                    <div className="font-['Roboto',Helvetica] font-semibold text-black text-2xl">
                      {member.name}
                    </div>
                    <div className="font-['Poppins',Helvetica] font-light text-black text-xl mt-1">
                      {member.role}
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  className="w-[189px] h-[454px] rounded-[30px] object-cover"
                  alt="Team member"
                  src={member.image}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
