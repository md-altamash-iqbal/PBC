import { Home, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/projects/Bg-hero.png";

const ProjectHero = () => {
  return (
  <section className="relative h-[600px]">
  <img
    src={heroImage}
    className="absolute inset-0 w-full h-full object-contain bg-[#081B33]"
  />

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Perfect Building Construction Projects"
       className="absolute inset-0 w-full h-full object-cover object-[85%_center]"
      />

      {/* Left Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#081B33]/95 via-[#081B33]/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 lg:px-8 flex items-center">
        <div className="max-w-xl">

          {/* Small Heading */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#F4B400]" />
            <span className="uppercase tracking-wider text-[#F4B400] font-semibold text-sm">
              OUR PROJECTS
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
            Our Completed
            <span className="block text-[#F4B400]">
              Projects
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-gray-300 leading-8">
            We take pride in delivering high-quality residential,
            commercial, and architectural projects that stand the test
            of time with exceptional craftsmanship and innovation.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mt-10 text-white">

            <Link
              to="/"
              className="flex items-center gap-2 hover:text-[#F4B400] transition"
            >
              <Home size={16} />
              Home
            </Link>

            <ChevronRight size={16} className="text-gray-400" />

            <span className="text-[#F4B400] font-semibold">
              Projects
            </span>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ProjectHero;