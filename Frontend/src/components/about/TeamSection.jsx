import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

import director from "../../assets/team/director.png";
import architect from "../../assets/team/architect.png";
import manager from "../../assets/team/manager.png";
import engineer from "../../assets/team/engineer.png";

const members = [
  {
    name: "Md Afzaal Iqbal",
    role: "Managing Director",
    image: director,
    description:
      "Leads the company with extensive experience in residential and commercial construction.",
  },
  {
    name: "Design Division",
    role: "Chief Architect",
    image: architect,
    description:
      "Specializes in modern architecture, sustainable design and innovative planning.",
  },
  {
    name: "Execution Division",
    role: "Project Manager",
    image: manager,
    description:
      "Ensures projects are delivered on schedule while maintaining exceptional quality.",
  },
  {
    name: "Structural Division",
    role: "Senior Civil Engineer",
    image: engineer,
    description:
      "Expert in structural engineering with a strong focus on safety and precision.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            OUR LEADERSHIP
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-[#081B33] dark:text-white">
            Meet Our <span className="text-[#F4B400]">Expert Team</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 dark:text-slate-300 leading-8">
            Our experienced professionals combine technical expertise,
            innovative thinking and a commitment to excellence to deliver
            projects that exceed expectations.
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 flex flex-col h-full"
            >
              {/* Image */}
              <div className="overflow-hidden aspect-[4/3] bg-gray-100 dark:bg-[#081B33]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-[#081B33] dark:text-white">
                  {member.name}
                </h3>

                <p className="text-[#F4B400] font-semibold text-sm mt-1">
                  {member.role}
                </p>

                {/* Gold Divider */}
                <div className="w-10 h-1 bg-[#F4B400] rounded-full mt-3"></div>

                <p className="text-gray-600 dark:text-slate-300 text-sm mt-3.5 leading-6 flex-1">
                  {member.description}
                </p>

                {/* Social Buttons */}
                <div className="flex gap-2.5 mt-5">
                  <Link
                    to="/contact"
                    aria-label={`Connect with ${member.role}`}
                    className="w-9 h-9 rounded-full bg-[#081B33] dark:bg-white/10 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#081B33] transition-colors duration-300"
                  >
                    <FaLinkedinIn size={16} />
                  </Link>

                  <a
                    href="mailto:perfectbuildingconstruction86@gmail.com"
                    aria-label={`Email ${member.role}`}
                    className="w-9 h-9 rounded-full bg-[#081B33] dark:bg-white/10 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#081B33] transition-colors duration-300"
                  >
                    <MdEmail size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;