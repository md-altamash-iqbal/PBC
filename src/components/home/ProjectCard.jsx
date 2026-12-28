import ProjectImage from "../projects/ProjectImage";
import { MapPin, Ruler } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({
  image,
  category,
  title,
  location,
  area,
}) => {
  return (
    <Link
      to="/projects"
      className="group overflow-hidden rounded-xl bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 shadow-md hover:shadow-2xl transition-all duration-500 block"
    >

      {/* Image */}

      <div className="relative overflow-hidden h-64">

        <ProjectImage
          src={image}
          alt={title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute top-4 left-4">

          <span className="bg-[#F4B400] text-[#081B33] px-3 py-1 rounded text-sm font-semibold">

            {category}

          </span>

        </div>

      </div>

      {/* Content */}

      <div className="p-5">

        <h3 className="text-2xl font-bold text-[#081B33] dark:text-white">

          {title}

        </h3>

        <div className="flex justify-between mt-5 text-gray-600 dark:text-slate-300 text-sm">

          <div className="flex items-center gap-2">

            <MapPin
              size={16}
              className="text-[#F4B400]"
            />

            {location}

          </div>

          <div className="flex items-center gap-2">

            <Ruler
              size={16}
              className="text-[#F4B400]"
            />

            {area}

          </div>

        </div>

      </div>

    </Link>
  );
};

export default ProjectCard;