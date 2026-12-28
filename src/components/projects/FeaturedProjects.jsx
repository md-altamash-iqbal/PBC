import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Ruler,
  Calendar,
  CheckCircle2,
  X,
  ArrowRight,
} from "lucide-react";
import ProjectCard from "./ProjectCard";
import useProjects from "./useProjects";
import ProjectNotice from "./ProjectNotice";
import ProjectImage from "./ProjectImage";

const FeaturedProjects = () => {
  const catalog = useProjects();
  const { projects } = catalog;
  const [categoryChoice, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = projects.find(project => project.id === selectedId);
  const categories = [...new Set(["All", ...projects.map(p => p.category)])];
  const activeCategory = categories.includes(categoryChoice) ? categoryChoice : "All";
  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-6">
          <div>
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
              FEATURED PROJECTS
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#081B33] dark:text-white mt-4">
              Our Recent Works
            </h2>

            <p className="text-gray-600 dark:text-slate-300 mt-5 max-w-2xl leading-8">
              Explore our residential, commercial, interior,
              and infrastructure projects that reflect our commitment to quality
              and excellence.
            </p>
          </div>

          <Link
            to="/quote"
            className="bg-[#081B33] dark:bg-[#F4B400] hover:bg-[#F4B400] dark:hover:bg-[#e6a700] hover:text-[#081B33] text-white dark:text-[#081B33] px-8 py-4 rounded-lg font-semibold transition shrink-0"
          >
            Start Your Project
          </Link>
        </div>

        <div className="text-[#081B33] dark:text-slate-200">
          <ProjectNotice {...catalog} empty={!projects.length && "No projects have been published yet."} />
        </div>
        {projects.length > 0 && <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={activeCategory === category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition cursor-pointer border ${
                activeCategory === category
                  ? "bg-[#F4B400] text-[#081B33] border-[#F4B400] shadow-md"
                  : "bg-white dark:bg-[#0F213B] text-[#081B33] dark:text-slate-100 border-gray-200 dark:border-white/15 hover:border-[#F4B400]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>}

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              category={project.category}
              location={project.location}
              area={project.area}
              onViewDetails={() => setSelectedId(project.id)}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#081B33]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#081B33] hover:bg-[#F4B400] flex items-center justify-center shadow-lg transition cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="md:w-1/2 bg-[#081B33]">
              <ProjectImage
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>

            <div className="md:w-1/2 p-8 overflow-y-auto">
              <span className="inline-block bg-[#F4B400]/20 text-[#081B33] dark:text-[#F4B400] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {[selectedProject.category, selectedProject.status].filter(Boolean).join(" · ")}
              </span>

              <h3 className="text-3xl font-bold text-[#081B33] dark:text-white mt-4">
                {selectedProject.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 text-sm text-gray-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#F4B400] shrink-0" />
                  <span>{selectedProject.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ruler size={16} className="text-[#F4B400] shrink-0" />
                  <span>{selectedProject.area}</span>
                </div>
                {selectedProject.year && <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-[#F4B400] shrink-0" />
                  <span>{selectedProject.year}</span>
                </div>}
              </div>

              <p className="text-gray-600 dark:text-slate-300 leading-7 mt-6">
                {selectedProject.description}
              </p>

              {selectedProject.highlights.length > 0 && <div className="mt-6">
                <h4 className="font-bold text-[#081B33] dark:text-white mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-[#F4B400] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/quote"
                  className="bg-[#F4B400] hover:bg-[#081B33] dark:hover:bg-white hover:text-white dark:hover:text-[#081B33] text-[#081B33] px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2 transition"
                >
                  Request Similar Quote
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/gallery"
                  className="border border-gray-300 dark:border-white/20 hover:border-[#081B33] dark:hover:border-[#F4B400] text-[#081B33] dark:text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedProjects;
