import { useServices } from "../../context/useServices";
import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import logo from "../../assets/Logo.png";
import { useTheme } from "../../context/useTheme";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { services } = useServices();
  const [mobileMenu, setMobileMenu] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-[#081B33] shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-white/10 transition-colors duration-200">
      <div className="container-pbc">
        <div className="flex items-center justify-between h-24 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={logo}
              alt="Perfect Building Construction Logo"
              className="h-14 xl:h-16 w-auto object-contain dark:bg-white dark:rounded-lg dark:p-1 transition"
            />
            <div className="whitespace-nowrap">
              <h2 className="text-lg xl:text-2xl font-bold leading-tight text-[#081B33] dark:text-white">
                PERFECT BUILDING
              </h2>
              <p className="text-xs xl:text-sm tracking-widest text-gray-600 dark:text-slate-300">
                CONSTRUCTION
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-[15px] whitespace-nowrap">
            {navLinks.slice(0, 2).map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `transition duration-300 ${
                      isActive
                        ? "text-[#F4B400] font-semibold"
                        : "text-[#081B33] dark:text-slate-100 hover:text-[#F4B400]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}

            {/* Services Dropdown */}
            <li className="relative group py-4">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `flex items-center gap-1 transition duration-300 ${
                    isActive
                      ? "text-[#F4B400] font-semibold"
                      : "text-[#081B33] dark:text-slate-100 hover:text-[#F4B400]"
                  }`
                }
              >
                Services
                {services.length > 0 && <ChevronDown size={16} />}
              </NavLink>

              <div className="absolute left-0 top-full max-h-[65vh] overflow-y-auto whitespace-normal empty:!hidden hidden group-hover:block group-focus-within:block bg-white dark:bg-[#0F213B] shadow-xl rounded-xl border border-gray-100 dark:border-white/10 w-64 py-2 z-50">
                {!services.length && <li><Link to="/services">View services</Link></li>}
                {services.map((service) => (
                  <Link
                    key={service.id}
                    to={service.path}
                    className="block px-5 py-2.5 text-sm text-[#081B33] dark:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-white/10 hover:text-[#F4B400] transition"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </li>

            {navLinks.slice(2).map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `transition duration-300 ${
                      isActive
                        ? "text-[#F4B400] font-semibold"
                        : "text-[#081B33] dark:text-slate-100 hover:text-[#F4B400]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions: Theme Toggle + Quote Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-lg border border-gray-200 dark:border-white/15 bg-[#F8FAFC] dark:bg-white/5 text-[#081B33] dark:text-[#F4B400] hover:border-[#F4B400] hover:bg-[#F4B400]/15 flex items-center justify-center transition cursor-pointer"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              to="/quote"
              className="bg-[#F4B400] hover:bg-[#e6a700] text-[#081B33] font-semibold px-6 py-3 rounded-md transition duration-300 whitespace-nowrap"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-lg border border-gray-200 dark:border-white/15 bg-[#F8FAFC] dark:bg-white/5 text-[#081B33] dark:text-[#F4B400] flex items-center justify-center transition cursor-pointer"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              className="text-[#081B33] dark:text-white p-2 cursor-pointer"
              aria-label={mobileMenu ? "Close menu" : "Open menu"}
            >
              {mobileMenu ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="lg:hidden bg-white dark:bg-[#0F213B] shadow-lg border-t border-gray-100 dark:border-white/10">
          <div className="flex flex-col px-6 py-5 gap-4">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Services", path: "/services" },
              { name: "Projects", path: "/projects" },
              { name: "Gallery", path: "/gallery" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenu(false)}
                className={({ isActive }) =>
                  `py-1 ${
                    isActive
                      ? "text-[#F4B400] font-semibold"
                      : "text-[#081B33] dark:text-slate-100 hover:text-[#F4B400]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/quote"
              onClick={() => setMobileMenu(false)}
              className="bg-[#F4B400] hover:bg-[#e6a700] text-[#081B33] py-3 rounded-md font-semibold text-center mt-2"
            >
              GET A QUOTE
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
