import {
  MessageCircleMore,
  ClipboardList,
  Calculator,
  HardHat,
  KeyRound,
  ArrowRight,
} from "lucide-react";

const processSteps = [
  {
    id: 1,
    icon: MessageCircleMore,
    title: "Consultation",
    description: "Understanding your needs and project requirements.",
  },
  {
    id: 2,
    icon: ClipboardList,
    title: "Planning",
    description: "Designing and planning every project carefully.",
  },
  {
    id: 3,
    icon: Calculator,
    title: "Estimation",
    description: "Transparent cost estimation and budgeting.",
  },
  {
    id: 4,
    icon: HardHat,
    title: "Construction",
    description: "Quality construction with expert supervision.",
  },
  {
    id: 5,
    icon: KeyRound,
    title: "Handover",
    description: "On-time project delivery and customer satisfaction.",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-20 lg:py-24 bg-white dark:bg-[#0B1628] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase text-[#F4B400] tracking-[3px] font-semibold text-sm">
            OUR PROCESS
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#081B33] dark:text-white mt-3">
            Our Working Process
          </h2>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-stretch">
          {processSteps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="relative group flex flex-col items-center text-center bg-[#F8FAFC] dark:bg-[#0F213B] rounded-2xl p-7 border border-gray-100 dark:border-white/10 hover:shadow-lg transition-all duration-300"
              >
                {/* Centered Arrow Connector on Desktop */}
                {index !== processSteps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-5 h-5 items-center justify-center text-[#F4B400]">
                    <ArrowRight size={20} />
                  </div>
                )}

                {/* Circle */}
                <div className="w-16 h-16 rounded-full border-2 border-[#F4B400] bg-white dark:bg-[#081B33] flex items-center justify-center text-[#F4B400] group-hover:bg-[#F4B400] group-hover:text-white dark:group-hover:text-[#081B33] transition-all duration-300 shadow-sm">
                  <Icon size={26} />
                </div>

                <span className="text-xs font-bold tracking-widest text-[#F4B400] mt-4">
                  0{item.id}
                </span>

                {/* Title */}
                <h3 className="mt-1 font-bold text-lg text-[#081B33] dark:text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-slate-300 text-sm leading-6 mt-2.5 flex-1">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
