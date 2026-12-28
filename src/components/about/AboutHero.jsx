import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import hero from "../../assets/about/banner.png";

const AboutHero = () => {
  return (
    <section
      className="relative min-h-[340px] lg:min-h-[380px] bg-cover bg-center flex items-center py-12 lg:py-14 overflow-hidden"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#081B33]/95 via-[#081B33]/75 to-transparent"></div>
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint"></div>

      <div className="relative container-pbc">
        <div className="max-w-3xl">
          {/* Small Title */}
          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm mb-4">
            WHO WE ARE
          </p>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
            Building Trust Through{" "}
            <span className="text-[#F4B400]">Engineering Excellence</span>
          </h1>

          {/* Description */}
          <p className="mt-4 text-sm sm:text-base text-gray-200 leading-7 max-w-xl">
            Perfect Building Construction is a leading construction and
            architectural consultancy firm dedicated to delivering exceptional
            spaces that inspire, endure and elevate life.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mt-6 text-sm">
            <Link
              to="/"
              className="text-[#F4B400] hover:text-white transition"
            >
              Home
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-white font-medium">About Us</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
