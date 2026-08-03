import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

const FeaturedProjects = () => {
  return (
    <section className="py-24 bg-[#F8FAFC]">

      <div className="max-w-screen-xl mx-auto px-6">

        {/* Heading */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16">

          <div>

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
              FEATURED PROJECTS
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#081B33] mt-4">
              Our Recent Works
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl leading-8">
              Explore some of our completed residential, commercial,
              interior, and infrastructure projects that reflect our
              commitment to quality and excellence.
            </p>

          </div>

          <Link
            to="/contact"
            className="mt-8 lg:mt-0 bg-[#081B33] hover:bg-[#F4B400] hover:text-[#081B33] text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            Start Your Project
          </Link>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              category={project.category}
              location={project.location}
              area={project.area}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default FeaturedProjects;