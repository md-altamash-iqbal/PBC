import { useServices } from "../context/useServices";
import ServiceIcon from "../components/common/ServiceIcon";
import ServiceNotice from "../components/common/ServiceNotice";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Building2,
  HardHat,
  Calculator,
  ArrowRight,
  ChevronRight,
  MessageCircleMore,
  ClipboardList,
  ShieldCheck,
  KeyRound,
  Plus,
  Minus,
  CheckCircle2,
  X,
  UsersRound,
  BadgeCheck,
} from "lucide-react";
import heroImage from "../assets/hero/hero-bg.png";
import { servicePhotos, faqsData } from "../data/services";

function servicePhoto(service) {
  return servicePhotos.get(service.slug) || heroImage;
}

const processSteps = [
  {
    step: "01",
    icon: MessageCircleMore,
    title: "Consultation",
    desc: "Understanding your needs and project goals.",
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "Planning & Design",
    desc: "Creating smart layouts and detailed plans.",
  },
  {
    step: "03",
    icon: Calculator,
    title: "Estimation",
    desc: "Transparent cost estimation and timeline planning.",
  },
  {
    step: "04",
    icon: HardHat,
    title: "Construction",
    desc: "Quality construction with expert supervision.",
  },
  {
    step: "05",
    icon: ShieldCheck,
    title: "Quality Check",
    desc: "Rigorous quality checks at every level.",
  },
  {
    step: "06",
    icon: KeyRound,
    title: "Handover",
    desc: "On-time project handover with complete support.",
  },
];

const stats = [
  { icon: Building2, number: "50+", label: "Projects Completed" },
  { icon: UsersRound, number: "100+", label: "Happy Clients" },
  { icon: HardHat, number: "10+", label: "Expert Engineers" },
  { icon: BadgeCheck, number: "5+", label: "Years Experience" },
];

const Services = () => {
  const { services } = useServices();
  const [selectedId, setSelectedId] = useState(null);
  const selectedService = services.find(item => item.id === selectedId);
  const [openFaq, setOpenFaq] = useState(0);
  const { hash } = useLocation();

  const targetSlug = services.find(service => service.path === "/services" + hash)?.slug;
  useEffect(() => {
    if (!targetSlug) return;
    document.getElementById(targetSlug)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [targetSlug]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    if (selectedService) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative min-h-[340px] lg:min-h-[380px] bg-[#081B33] overflow-hidden flex items-center py-12 lg:py-14">
        <img
          src={heroImage}
          alt="Perfect Building Construction services"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#081B33]/95 via-[#081B33]/80 to-[#081B33]/35" />
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint" />

        <div className="relative z-10 container-pbc h-full flex items-center">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm mb-4">
              OUR SERVICES
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Comprehensive Solutions{" "}
              <span className="text-[#F4B400]">For Every Need</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-200 leading-7 max-w-xl">
              We provide end-to-end construction and architectural solutions
              with modern designs, quality materials, and on-time delivery.
            </p>

            <div className="flex items-center gap-2 mt-6 text-sm">
              <Link
                to="/"
                className="text-[#F4B400] hover:text-white transition"
              >
                Home
              </Link>
              <ChevronRight size={16} className="text-gray-400" />
              <span className="text-white font-medium">Services</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
        <div className="container-pbc">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm">
              WHAT WE OFFER
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#081B33] dark:text-white mt-3">
              Our Construction &amp; Consultancy Services
            </h2>
          </div>

          <ServiceNotice />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {services.map((service) => {
              return (
                <div
                  key={service.id}
                  id={service.slug}
                  className="group bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col scroll-mt-28"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={servicePhoto(service)}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute bottom-3 left-3 w-12 h-12 rounded-xl bg-[#081B33] text-[#F4B400] flex items-center justify-center shadow-lg border border-[#F4B400]/40">
                      <ServiceIcon name={service.iconName} size={22} />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-[#081B33] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-300 leading-6 mt-3 flex-1">
                      {service.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedId(service.id)}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4B400] hover:text-[#081B33] dark:hover:text-white transition cursor-pointer w-fit"
                    >
                      READ MORE
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6-Step Process */}
      <section className="relative bg-[#081B33] dark:bg-[#050D1A] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint" />
        <div className="relative container-pbc">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm">
              OUR PROCESS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
              From Concept To Completion
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="text-center group">
                  <div className="w-16 h-16 mx-auto rounded-full bg-white text-[#081B33] group-hover:bg-[#F4B400] transition flex items-center justify-center shadow-lg border-4 border-[#081B33] outline-2 outline-[#F4B400]/50">
                    <Icon size={26} />
                  </div>
                  <p className="text-[#F4B400] font-bold text-sm mt-5">
                    {item.step}
                  </p>
                  <h3 className="font-bold text-base mt-1">{item.title}</h3>
                  <p className="text-xs text-gray-300 leading-5 mt-2">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Stats Strip */}
          <div className="mt-16 bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-2xl shadow-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/10 text-[#081B33] dark:text-white">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center justify-center gap-4 py-7 px-5"
                >
                  <Icon size={36} className="text-[#F4B400] shrink-0" />
                  <div>
                    <p className="text-3xl font-bold leading-none">
                      {stat.number}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ + CTA Card */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
        <div className="container-pbc grid lg:grid-cols-12 gap-10 items-start">
          {/* FAQs */}
          <div className="lg:col-span-6">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm mb-3">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <div className="space-y-3 mt-6">
              {faqsData.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="bg-white dark:bg-[#0F213B] rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[#081B33] dark:text-white hover:text-[#F4B400] transition cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <Minus size={18} className="text-[#F4B400] shrink-0" />
                      ) : (
                        <Plus size={18} className="text-[#F4B400] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-gray-600 dark:text-slate-300 leading-7 border-t border-gray-100 dark:border-white/10 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Card */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl min-h-[380px] flex items-center bg-[#081B33]">
            <img
              src={heroImage}
              alt="Ready to build your dream project"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 p-10 lg:p-12 text-white">
              <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-xs">
                LET&apos;S BUILD TOGETHER
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight">
                Ready To Build Your{" "}
                <span className="text-[#F4B400]">Dream Project?</span>
              </h2>
              <p className="text-gray-200 mt-4 leading-7 max-w-md">
                Get expert consultation and a custom, transparent quotation
                tailored to your plot and requirements.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/quote"
                  className="bg-[#F4B400] hover:bg-white text-[#081B33] font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 transition"
                >
                  GET FREE CONSULTATION
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/contact"
                  className="border border-white/60 hover:bg-white hover:text-[#081B33] text-white font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 transition"
                >
                  CONTACT US
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#081B33]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
        >
          <div
            className="bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#081B33] hover:bg-[#F4B400] flex items-center justify-center shadow-lg transition cursor-pointer"
            >
              <X size={20} />
            </button>

            <img
              src={servicePhoto(selectedService)}
              alt={selectedService.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-8 overflow-y-auto">
              <h3 className="text-3xl font-bold text-[#081B33] dark:text-white">
                {selectedService.title}
              </h3>
              <p className="text-gray-600 dark:text-slate-300 leading-7 mt-4">
                {selectedService.details}
              </p>

              {selectedService.deliverables.length > 0 && <>
              <h4 className="font-bold text-[#081B33] dark:text-white mt-6 mb-3">
                What&apos;s Included
              </h4>
              <ul className="grid sm:grid-cols-2 gap-3">
                {selectedService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-slate-200"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-[#F4B400] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              </>}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/quote"
                  className="bg-[#F4B400] hover:bg-[#081B33] hover:text-white text-[#081B33] px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2 transition"
                >
                  Request a Quote
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/contact"
                  className="border border-gray-300 dark:border-white/20 hover:border-[#081B33] dark:hover:border-[#F4B400] text-[#081B33] dark:text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Ask a Question
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;
