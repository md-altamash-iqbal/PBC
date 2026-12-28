import ProjectCard from "./ProjectCard";
import { Link } from "react-router-dom";
import useProjects from "../projects/useProjects";
import { recentCompleted } from "../projects/catalog";
import ProjectNotice from "../projects/ProjectNotice";


const ProjectSection = () => {
  const catalog = useProjects();
  const completed = recentCompleted(catalog.projects);
  return (
    <section className="py-20 lg:py-24 bg-[#081B33] dark:bg-[#050D1A] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
          <div>
            <p className="uppercase tracking-[3px] text-[#F4B400] font-semibold">
              OUR PROJECTS
            </p>

            <h2 className="text-5xl font-bold text-white mt-3">
              Our Recent Completed Projects
            </h2>
          </div>

          <Link
            to="/projects"
            className="mt-6 lg:mt-0 border border-white text-white hover:bg-[#F4B400] hover:text-[#081B33] transition px-8 py-3 rounded-md font-semibold"
          >
            VIEW ALL PROJECTS
          </Link>
        </div>

        <div className="text-white">
          <ProjectNotice {...catalog} empty={!completed.length && "No completed projects yet."} />
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-7">
          {completed.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              category={project.category}
              title={project.title}
              location={project.location}
              area={project.area}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
