import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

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
      "Leads the company with over 20 years of experience in residential and commercial construction.",
  },
  {
    name: "Md Afzaal Iqbal",
    role: "Chief Architect",
    image: architect,
    description:
      "Specializes in modern architecture, sustainable design and innovative planning.",
  },
  {
    name: "Md Afzaal Iqbal",
    role: "Project Manager",
    image: manager,
    description:
      "Ensures projects are delivered on schedule while maintaining exceptional quality.",
  },
  {
    name: "Md Afzaal Iqbal",
    role: "Senior Civil Engineer",
    image: engineer,
    description:
      "Expert in structural engineering with a strong focus on safety and precision.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            OUR LEADERSHIP
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-[#081B33]">
            Meet Our <span className="text-[#F4B400]">Expert Team</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 leading-8">
            Our experienced professionals combine technical expertise,
            innovative thinking and a commitment to excellence to deliver
            projects that exceed expectations.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 flex flex-col h-full"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[360px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-[#081B33]">
                  {member.name}
                </h3>

                <p className="text-[#F4B400] font-semibold mt-2">
                  {member.role}
                </p>

                {/* Gold Divider */}
                <div className="w-14 h-1 bg-[#F4B400] rounded-full mt-4"></div>

                <p className="text-gray-600 mt-5 leading-7 flex-1">
                  {member.description}
                </p>

                {/* Social Buttons */}
                <div className="flex gap-3 mt-6">
                  <button className="w-10 h-10 rounded-full bg-[#081B33] text-white flex items-center justify-center hover:bg-[#F4B400] transition-colors duration-300">
                    <FaLinkedinIn size={18} />
                  </button>

                  <button className="w-10 h-10 rounded-full bg-[#081B33] text-white flex items-center justify-center hover:bg-[#F4B400] transition-colors duration-300">
                    <MdEmail size={18} />
                  </button>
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