import { ArrowRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import bgImage from "../../assets/about/cta-bg.jpg";

const CTASection = () => {
  return (
    <section
      className="relative py-32 bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#081B33]/85"></div>

      <div className="relative max-w-screen-xl mx-auto px-6">

        <div className="text-center text-white">

          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            LET'S BUILD TOGETHER
          </p>

          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">

            Ready To Build Your

            <span className="text-[#F4B400]">
              {" "}Dream Project?
            </span>

          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-300 leading-8">

            Whether it's a residential home, commercial complex,
            renovation or architectural consultancy,
            our experienced team is ready to bring your vision to life.

          </p>

          {/* Buttons */}

          <div className="flex flex-wrap justify-center gap-6 mt-12">

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#F4B400] text-[#081B33] px-8 py-4 rounded-lg font-semibold hover:bg-white transition"
            >
              <PhoneCall size={20} />

              Get Free Consultation
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center gap-3 border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#081B33] transition"
            >
              View Projects

              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24">

          <div className="text-center">
            <h3 className="text-5xl font-bold text-[#F4B400]">500+</h3>
            <p className="mt-3 text-gray-300">Projects Completed</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-bold text-[#F4B400]">20+</h3>
            <p className="mt-3 text-gray-300">Years Experience</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-bold text-[#F4B400]">300+</h3>
            <p className="mt-3 text-gray-300">Happy Clients</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-bold text-[#F4B400]">50+</h3>
            <p className="mt-3 text-gray-300">Expert Engineers</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CTASection;