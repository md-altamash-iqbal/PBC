import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../assets/hero/hero-bg1.png";

const ContactHero = () => {
  return (
    <section className="relative h-[500px] lg:h-[560px] overflow-hidden bg-[#0B1F3A]">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Perfect Building Construction"
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-center
        "
      />

      {/* Dark Gradient Overlay */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-r
          from-[#0B1F3A]/65
          via-[#0B1F3A]/50
          to-[#0B1F3A]/10
        "
      />

      {/* Subtle Blueprint Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/graphy.png')",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-center">

        <div className="max-w-3xl text-white">

          {/* Small Heading */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#F4B400]" />

            <span className="uppercase tracking-[3px] text-[#F4B400] font-semibold text-sm">
              GET IN TOUCH
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08]">

            Let's Build Something

            <span className="block text-[#F4B400]">
              Extraordinary
            </span>

            Together

          </h1>

          {/* Description */}
          <p className="mt-7 text-base md:text-lg text-gray-300 leading-8 max-w-2xl">
            Have a project in mind? We'd love to hear from you.
            Reach out for consultations, construction services,
            architectural planning, or any project inquiries.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mt-8 text-sm">

            <Link
              to="/"
              className="
                flex items-center gap-2
                text-[#F4B400]
                hover:text-white
                transition-colors duration-300
              "
            >
              <Home size={16} />
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-gray-400"
            />

            <span className="text-white font-medium">
              Contact Us
            </span>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactHero;