import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../assets/contact/contact-bg.png";

const ContactHero = () => {
  return (
    <section
      className="relative h-[500px] lg:h-[560px] bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#081B33]/75"></div>

      {/* Blueprint Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/graphy.png')",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-screen-xl mx-auto h-full px-6 flex items-center">
        <div className="max-w-3xl text-white">

          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold mb-5">
            GET IN TOUCH
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            Let's Build Something
            <br />
            <span className="text-[#F4B400]">
              Extraordinary
            </span>{" "}
            Together
          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-8 max-w-2xl">
            Have a project in mind? We'd love to hear from you.
            Reach out for consultations, construction services,
            architectural planning, or any project inquiries.
          </p>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mt-10 text-sm">

            <Link
              to="/"
              className="text-[#F4B400] hover:text-white transition"
            >
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-gray-400"
            />

            <span className="text-white">
              Contact Us
            </span>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactHero;