import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import heroImage from "../../assets/gallery/gallery-hero.png";

const GalleryHero = () => {
  return (
    <section className="relative h-[600px] overflow-hidden bg-[#081B33]">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Perfect Building Construction Projects"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          object-[85%_center]
        "
      />

      {/* Dark Gradient Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-[#081B33]/55
          via-[#081B33]/45
          to-[#081B33]/10
        "
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 lg:px-8 flex items-center">

        <div className="max-w-xl">

          {/* Small Heading */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#F4B400]" />

            <span className="uppercase tracking-wider text-[#F4B400] font-semibold text-sm">
              OUR GALLERY
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
            Spaces That
            <span className="block text-[#F4B400]">
              Inspire Great Living
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-gray-300 leading-8">
            Explore our gallery of completed projects, stunning designs,
            and moments that define our commitment to excellence.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mt-10 text-white">

            <Link
              to="/"
              className="hover:text-[#F4B400] transition"
            >
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-gray-400"
            />

            <span className="text-[#F4B400] font-semibold">
              Gallery
            </span>

          </div>

        </div>

      </div>

    </section>
  );
};

export default GalleryHero;