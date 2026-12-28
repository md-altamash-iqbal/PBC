import { useServices } from "../../context/useServices";
import ServiceIcon from "../common/ServiceIcon";
import ServiceNotice from "../common/ServiceNotice";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceSection = () => {
  const { services } = useServices();
  return (
   <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#071120] transition-colors duration-200">

      <div className="container-pbc">

        {/* Heading */}

        <div className="text-center mb-14">

          <p className="uppercase text-[#F4B400] tracking-[3px] font-semibold">

            OUR SERVICES

          </p>

          <h2 className="text-5xl font-bold text-[#081B33] dark:text-white mt-3">

            Our Construction & Consultancy Services

          </h2>

        </div>

        <ServiceNotice />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {services.slice(0, 6).map((service) => (

            <Link
              key={service.id}
              to={service.path}
              className="group bg-white dark:bg-[#0F213B] rounded-xl p-8 shadow-md border border-transparent dark:border-white/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 block"
            >

              <div className="text-[#F4B400] mb-6 group-hover:scale-110 transition">

                <ServiceIcon name={service.iconName} size={42} strokeWidth={1.5} />

              </div>

              <h3 className="text-lg font-bold text-[#081B33] dark:text-white leading-7">

                {service.title}

              </h3>

              <p className="text-gray-600 dark:text-slate-300 text-sm mt-4 leading-7">

                {service.shortDesc}

              </p>

            </Link>

          ))}

        </div>

        {/* Button */}

        <div className="flex justify-center mt-12">

          <Link 
          to='/services'
          className="bg-[#081B33] dark:bg-[#F4B400] hover:bg-[#F4B400] dark:hover:bg-[#e6a700] hover:text-[#081B33] transition-all text-white dark:text-[#081B33] px-10 py-4 rounded-md flex items-center gap-3 font-semibold">

            VIEW ALL SERVICES

            <ArrowRight size={18} />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default ServiceSection;