import { CalendarDays } from "lucide-react";

const milestones = [
  {
    year: "2018",
    title: "Company Founded",
    description:
      "Perfect Building Construction was established with a vision to deliver high-quality residential and commercial projects.",
  },
  {
    year: "2020",
    title: "50+ Projects Delivered",
    description:
      "Successfully completed more than 50 construction projects with a strong focus on quality and customer satisfaction.",
  },
  {
    year: "2022",
    title: "Commercial Expansion",
    description:
      "Expanded into commercial infrastructure and industrial construction with modern engineering practices.",
  },
  {
    year: "2024",
    title: "100+ Happy Clients",
    description:
      "Became one of the trusted construction companies by delivering projects on time and within budget.",
  },
];
const Timeline = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#071120] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            OUR JOURNEY
          </p>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#081B33] dark:text-white">
            Milestones That Define
            <span className="text-[#F4B400]"> Our Growth</span>
          </h2>

          <p className="mt-6 text-gray-600 dark:text-slate-300 max-w-3xl mx-auto leading-8">
            Every project has strengthened our commitment to quality,
            innovation, and customer satisfaction. Here's how our journey has
            evolved over the years.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Horizontal Line */}
          <div className="hidden lg:block absolute top-10 left-0 w-full h-1 bg-[#F4B400]/30"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch relative">
            {milestones.map((item, index) => (
              <div key={index} className="relative text-center">
                {/* Circle */}
                <div className="relative z-10 mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-[#081B33] border-4 border-[#F4B400] shadow-lg">
                  <CalendarDays className="text-[#F4B400]" size={32} />
                </div>

                {/* Year */}
                <h3 className="mt-6 text-3xl font-bold text-[#F4B400]">
                  {item.year}
                </h3>

                {/* Card */}
                <div className="mt-6 bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col min-h-[300px]">
                  <h4 className="text-xl font-bold text-[#081B33] dark:text-white">
                    {item.title}
                  </h4>

                  <div className="w-14 h-1 bg-[#F4B400] rounded-full mt-4 mx-auto"></div>

                  <p className="mt-5 text-gray-600 dark:text-slate-300 leading-7 flex-1">
                    {item.description}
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

export default Timeline;
