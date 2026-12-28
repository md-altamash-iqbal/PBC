import {
  ShieldCheck,
  HardHat,
  Clock3,
  Award,
} from "lucide-react";

const features = [
  {
    icon: <HardHat size={34} />,
    title: "5+ Years Experience",
    description:
      "Delivering residential and commercial construction with proven expertise.",
  },
  {
    icon: <Award size={34} />,
    title: "Premium Quality",
    description:
      "We use only certified materials and follow international construction standards.",
  },
  {
    icon: <Clock3 size={34} />,
    title: "On-Time Delivery",
    description:
      "Every project is completed within the committed timeline without compromising quality.",
  },
  {
    icon: <ShieldCheck size={34} />,
    title: "Safety First",
    description:
      "Strict safety protocols ensure secure construction sites and reliable workmanship.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#081B33] dark:bg-[#050D1A] text-white transition-colors duration-200">
      <div className="container-pbc">

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            WHY CHOOSE US
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold mt-5 leading-tight">
            Building Excellence
            <span className="text-[#F4B400]">
              {" "}Since 2018
            </span>
          </h2>

          <p className="text-gray-300 mt-6 leading-8">
            We combine engineering expertise, innovative construction
            techniques and uncompromising quality to create spaces
            that stand the test of time.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-[#F4B400] hover:text-[#081B33] transition-all duration-500 group"
            >

              <div className="w-16 h-16 rounded-full bg-[#F4B400] text-[#081B33] flex items-center justify-center group-hover:bg-[#081B33] group-hover:text-white transition">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mt-8">

                {item.title}

              </h3>

              <p className="mt-5 leading-7 text-gray-300 group-hover:text-[#081B33]">

                {item.description}

              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;