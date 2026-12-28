import ProjectImage from "./ProjectImage";
import { MapPin, Ruler, ArrowRight } from "lucide-react";

const ProjectCard = ({
  image,
  title,
  category,
  location,
  area,
  onViewDetails,
}) => {
  return (
    <div className="group bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
      <div className="relative overflow-hidden">
        <ProjectImage
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <span className="absolute top-5 right-5 bg-[#F4B400] text-[#081B33] px-4 py-1.5 rounded-full text-sm font-semibold shadow">
          {category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-[#081B33] dark:text-white">{title}</h3>

        <div className="space-y-3 mt-5 flex-1">
          <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300">
            <MapPin size={18} className="text-[#F4B400] shrink-0" />
            {location}
          </div>

          <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300">
            <Ruler size={18} className="text-[#F4B400] shrink-0" />
            {area}
          </div>
        </div>

        <button
          type="button"
          onClick={onViewDetails}
          className="mt-7 inline-flex items-center gap-2 font-semibold text-[#081B33] dark:text-[#F4B400] hover:text-[#F4B400] dark:hover:text-white transition cursor-pointer w-fit"
        >
          View Details
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
