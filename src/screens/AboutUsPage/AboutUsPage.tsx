import React from "react";
import {
  Header,
  Hero,
  WhyChooseUs,
  WhatWeOffer,
  Team,
  Testimonials,
  Footer,
} from "./sections";

export const AboutUsPage = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-h-screen">
      <Header />
      <Hero />
      <WhyChooseUs />
      <WhatWeOffer />
      <Team />
      <Testimonials />
      <Footer />
    </div>
  );
};
