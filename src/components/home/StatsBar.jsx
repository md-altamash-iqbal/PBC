import {
  Building2,
  UsersRound,
  HardHat,
  BadgeCheck,
} from "lucide-react";

const stats = [
  {
    icon: <Building2 size={42} strokeWidth={1.6} />,
    number: "50+",
    title: "Projects Completed",
  },
  {
    icon: <UsersRound size={42} strokeWidth={1.6} />,
    number: "100+",
    title: "Happy Clients",
  },
  {
    icon: <HardHat size={42} strokeWidth={1.6} />,
    number: "10+",
    title: "Expert Engineers",
  },
  {
    icon: <BadgeCheck size={42} strokeWidth={1.6} />,
    number: "5+",
    title: "Years Experience",
  },
];

const StatsBar = () => {
  return (
    <section className="relative z-30 -mt-10">
      <div className="container-pbc">

        <div className="bg-white dark:bg-[#0F213B] rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.4)] border border-transparent dark:border-white/10 overflow-hidden transition-colors duration-200">

          <div className="grid grid-cols-2 lg:grid-cols-4">

            {stats.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-center gap-4 lg:gap-5 py-7 px-5
                ${
                  index < 2
                    ? "border-b lg:border-b-0 border-gray-200 dark:border-white/10"
                    : ""
                }
                ${
                  index % 2 === 0
                    ? "border-r border-gray-200 dark:border-white/10"
                    : ""
                }
                ${
                  index !== stats.length - 1
                    ? "lg:border-r lg:border-gray-200 dark:lg:border-white/10"
                    : ""
                }`}
              >

                {/* Icon */}

                <div className="text-[#081B33] dark:text-[#F4B400]">
                  {item.icon}
                </div>

                {/* Text */}

                <div>

                  <h2 className="text-[44px] leading-none font-bold text-[#081B33] dark:text-white">
                    {item.number}
                  </h2>

                  <p className="text-gray-600 dark:text-slate-300 text-lg mt-2">
                    {item.title}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default StatsBar;