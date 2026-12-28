import { useServices } from "../../context/useServices";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo.png";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Gallery", path: "/gallery" },
  { name: "Get a Quote", path: "/quote" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    icon: <FaFacebookF />,
    url: "https://facebook.com/",
    label: "Facebook",
  },
  {
    icon: <FaInstagram />,
    url: "https://instagram.com/",
    label: "Instagram",
  },
  {
    icon: <FaLinkedinIn />,
    url: "https://linkedin.com/",
    label: "LinkedIn",
  },
];

const Footer = () => {
  const { services } = useServices();
  return (
    <footer className="bg-[#081B33] dark:bg-[#050D1A] text-white border-t border-transparent dark:border-white/10">
      <div className="container-pbc pt-14 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logo}
                alt="Perfect Building Construction"
                className="h-14 w-auto bg-white rounded-lg p-1.5"
              />

              <div>
                <h2 className="text-xl font-bold leading-6">
                  PERFECT BUILDING
                </h2>

                <p className="text-sm tracking-widest text-gray-300">
                  CONSTRUCTION
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-7">
              Perfect Building Construction specializes in residential,
              commercial, and infrastructure projects, delivering quality,
              innovation, and excellence with complete customer satisfaction.
            </p>

            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#F4B400] hover:text-[#081B33] hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-[#F4B400] mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-gray-300 transition-all duration-300 hover:text-[#F4B400] hover:translate-x-1"
                  >
                    <ChevronRight size={15} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-[#F4B400] mb-4">
              Our Services
            </h3>

            <ul className="space-y-3">
              {!services.length && <li><Link to="/services">View services</Link></li>}
                {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.path}
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#F4B400] transition-all duration-300 hover:translate-x-1"
                  >
                    <ChevronRight size={15} />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-[#F4B400] mb-4">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">

              <div className="flex gap-3">
                <Phone size={18} className="text-[#F4B400] mt-1" />
                <a
                  href="tel:+919229451145"
                  className="text-gray-300 hover:text-[#F4B400]"
                >
                  +91 9229451145
                </a>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-[#F4B400] shrink-0 mt-1" />
                <a
                  href="mailto:perfectbuildingconstruction86@gmail.com"
                  className="text-gray-300 hover:text-[#F4B400] [overflow-wrap:anywhere]"
                >
                  perfectbuildingconstruction86@
                  <wbr />
                  gmail.com
                </a>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="text-[#F4B400] mt-1" />
                <p className="text-gray-300">
                  Danapur, Patna,
                  <br />
                  Bihar – 801105
                </p>
              </div>

              <div className="flex gap-3">
                <Clock size={18} className="text-[#F4B400] mt-1" />
                <p className="text-gray-300">
                  Monday – Saturday
                  <br />
                  9:00 AM – 6:00 PM
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-10 pt-5">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-3">

            <p>
              © {new Date().getFullYear()} Perfect Building Construction. All
              Rights Reserved.
            </p>

            <p>
              Designed & Developed with ❤️ by Perfect Building Construction
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;