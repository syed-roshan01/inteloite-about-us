import React from "react";

export const Hero = () => {
  return (
    <section className="container mx-auto px-16 py-20 grid grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="font-['Roboto',Helvetica] font-semibold text-black text-5xl leading-tight">
          INTELOITE
          <br />
          TECHNOLOGIES
        </h1>
        <p className="mt-8 font-['Poppins',Helvetica] font-light text-black text-base leading-10">
          Founded on the belief that technology should be simple, human, and
          purposeful, we partner with brands to build products that inspire
          trust, transform workflows, and shape the future.
        </p>

        <div className="mt-12 flex gap-[180px]">
          <div>
            <div className="font-['Roboto',Helvetica] font-semibold text-black text-5xl">
              2k+
            </div>
            <div className="font-['Poppins',Helvetica] font-light text-black text-xl mt-2">
              clients
            </div>
          </div>
          <div>
            <div className="font-['Roboto',Helvetica] font-semibold text-black text-5xl">
              5k+
            </div>
            <div className="font-['Poppins',Helvetica] font-light text-black text-xl mt-2">
              projects
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="grid grid-cols-2 gap-6">
          <img
            className="w-full h-56 rounded-[30px] object-cover"
            alt="Rectangle"
            src="/rectangle-96.png"
          />
          <img
            className="w-full h-56 rounded-[30px] object-cover"
            alt="Rectangle"
            src="/rectangle-97.png"
          />
        </div>
        <div className="mt-6 w-full h-56 bg-white rounded-[30px] shadow-[0px_4px_4px_#00000040] flex items-center justify-center">
          <div className="font-['Poppins',Helvetica] font-light text-black text-7xl">
            TAGLINE
          </div>
        </div>
      </div>
    </section>
  );
};
