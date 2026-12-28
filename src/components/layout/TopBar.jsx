import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function TopBar() {
  return (
    <div className="bg-[#081B33] dark:bg-[#050D1A] text-white text-[13px] border-b border-transparent dark:border-white/10">
      <div className="container-pbc h-10 flex items-center justify-between">

        {/* Left */}
        <div className="hidden lg:flex items-center divide-x divide-white/20">

          {/* Phone */}
          <a
            href="tel:+919229451145"
            className="flex items-center gap-2 pr-5 hover:text-[#F4B400] transition-colors duration-300"
          >
            <Phone size={14} className="text-[#F4B400]" />
            <span>+91 92294 51145</span>
          </a>

          {/* Email */}
          <a
            href="mailto:perfectbuildingconstruction86@gmail.com"
            className="flex items-center gap-2 px-5 hover:text-[#F4B400] transition-colors duration-300"
          >
            <Mail size={14} className="text-[#F4B400]" />
            <span>perfectbuildingconstruction86@gmail.com</span>
          </a>

          {/* Address */}
          <a
            href="https://maps.google.com/?q=Danapur,Patna,Bihar,801105"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 pl-5 hover:text-[#F4B400] transition-colors duration-300"
          >
            <MapPin size={14} className="text-[#F4B400]" />
            <span>Danapur, Patna, Bihar 801105</span>
          </a>

        </div>

        {/* Right */}
        <div className="flex items-center gap-3 ml-auto">

          <span className="hidden md:block text-gray-300">
            Follow Us:
          </span>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4B400] transition-colors duration-300"
            aria-label="Facebook"
          >
            <FaFacebookF size={13} />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4B400] transition-colors duration-300"
            aria-label="Instagram"
          >
            <FaInstagram size={13} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F4B400] transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={13} />
          </a>

        </div>

      </div>
    </div>
  );
}

export default TopBar;