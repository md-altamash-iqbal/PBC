import { ArrowRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../assets/hero/gallery-hero.png";

const Hero = () => {
  return (
    <section
      className="relative min-h-[580px] lg:h-[620px] bg-cover bg-center flex items-center py-16 pb-24 lg:py-0"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#081B33]/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 container-pbc h-full flex items-center justify-between gap-10">
          {/* Left Content */}
          <div className="w-full lg:max-w-2xl text-white">
            <p className="uppercase tracking-wider text-[#F4B400] font-semibold text-lg mb-6">
              BUILDING SPACES, CREATING FUTURES
            </p>

            <h1 className="font-bold leading-tight text-3xl sm:text-5xl lg:text-6xl">
              We Design.
              <br />
              We Build.
              <br />
              You <span className="text-[#F4B400]">Live.</span> We Care.
            </h1>

            <p className="mt-5 text-base lg:text-lg text-gray-200 max-w-xl leading-7">
              Perfect Building Construction provides end-to-end consultancy and
              construction solutions with modern designs, premium quality
              materials and on-time project delivery.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-7 flex-wrap">
              <Link
                to="/contact"
                className="bg-[#F4B400] hover:bg-[#dca000] text-[#081B33] font-semibold px-7 py-3 rounded-md flex items-center gap-3 transition duration-300"
              >
                GET FREE CONSULTATION
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/projects"
                className="border border-white hover:bg-white hover:text-[#081B33] text-white font-semibold px-7 py-3 rounded-md flex items-center gap-3 transition duration-300"
              >
                EXPLORE PROJECTS
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Floating Call Card */}
          <div className="hidden lg:block shrink-0 self-end mb-20">
            <div className="bg-[#081B33]/95 backdrop-blur-sm border border-[#F4B400] rounded-xl shadow-2xl px-7 py-6 min-w-[320px] xl:min-w-[350px]">
              <div className="flex items-center gap-5">
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0">
                  <PhoneCall size={24} className="text-[#081B33]" />
                </div>

                {/* Text */}
                <div>
                  <p className="text-[#F4B400] font-medium text-sm">
                    Call Us Anytime
                  </p>

                  <a
                    href="tel:+919229451145"
                    className="text-3xl xl:text-4xl font-bold text-white mt-1.5 block hover:text-[#F4B400] transition whitespace-nowrap"
                  >
                    92294 51145
                  </a>

                  <p className="text-gray-300 text-xs mt-1.5">
                    Mon – Sat: 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
      </div>

      {/* Blueprint Pattern */}

      <div className="absolute bottom-0 left-0 w-[420px] h-[220px] opacity-15 pointer-events-none bg-blueprint"></div>
    </section>
  );
};

export default Hero;
