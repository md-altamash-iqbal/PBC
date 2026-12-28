import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";

const ProjectCTA = () => {
  return (
    <section className="relative bg-[#081B33] dark:bg-[#050D1A] py-16 overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint"></div>

      <div className="relative container-pbc flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-5 text-center lg:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-full border-2 border-[#F4B400] flex items-center justify-center text-[#F4B400] shrink-0">
            <PhoneCall size={28} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">
              Have a Project in Mind?
            </h2>
            <p className="text-gray-300 mt-1.5">
              Let&apos;s turn your ideas into a durable, well-crafted structure.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/quote"
            className="bg-[#F4B400] hover:bg-white text-[#081B33] font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-3 transition whitespace-nowrap"
          >
            GET A FREE QUOTE
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/contact"
            className="border border-white/40 hover:border-[#F4B400] hover:text-[#F4B400] text-white font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-2 transition whitespace-nowrap"
          >
            CONTACT US
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectCTA;
