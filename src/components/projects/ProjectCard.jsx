import { MapPin, Ruler, ArrowRight } from "lucide-react";

const ProjectCard = ({
  image,
  title,
  category,
  location,
  area,
}) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">

      <div className="relative overflow-hidden">

        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <span className="absolute top-5 right-5 bg-[#F4B400] text-[#081B33] px-4 py-2 rounded-full text-sm font-semibold">
          {category}
        </span>

      </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#081B33]">
          {title}
        </h3>

        <div className="space-y-3 mt-5">

          <div className="flex items-center gap-2 text-gray-600">
            <MapPin size={18} className="text-[#F4B400]" />
            {location}
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <Ruler size={18} className="text-[#F4B400]" />
            {area}
          </div>

        </div>

        <button className="mt-7 flex items-center gap-2 font-semibold text-[#081B33] hover:text-[#F4B400] transition">
          View Details
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
};

export default ProjectCard;