import { Link } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";

const NotFound = () => {
  return (
    <section className="py-28 bg-[#F8FAFC] dark:bg-[#0B1628] text-center px-6 transition-colors duration-200">
      <div className="max-w-xl mx-auto">
        <p className="text-7xl sm:text-8xl font-bold text-[#F4B400]">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#081B33] dark:text-white mt-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 dark:text-slate-300 mt-4 leading-7">
          The page you are looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back to exploring Perfect Building
          Construction.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link
            to="/"
            className="bg-[#081B33] dark:bg-[#F4B400] hover:bg-[#F4B400] dark:hover:bg-[#e6a700] hover:text-[#081B33] text-white dark:text-[#081B33] font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 transition"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="border border-[#081B33] dark:border-white/25 hover:bg-[#081B33] dark:hover:bg-white/10 hover:text-white text-[#081B33] dark:text-white font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 transition"
          >
            View Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
