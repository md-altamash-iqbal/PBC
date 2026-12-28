import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Building,
  Sofa,
  HardHat,
  CheckCircle2,
  Building2,
  Home as HomeIcon,
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  X,
  PhoneCall,
  ArrowRight,
  MapPin,
} from "lucide-react";
import heroImage from "../assets/hero/hero-bg.png";
import { galleryCategories, galleryItems } from "../data/gallery";

const categoryIcons = {
  "All Images": LayoutGrid,
  Exterior: Building,
  Interior: Sofa,
  Construction: HardHat,
  "Completed Projects": CheckCircle2,
  Commercial: Building2,
  Residential: HomeIcon,
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All Images");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === "All Images"
      ? galleryItems
      : galleryItems.filter((item) => item.tags.includes(activeCategory));

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  }, [filteredItems.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    if (lightboxIndex !== null) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      {/* Hero Banner */}
      <section className="relative min-h-[340px] lg:min-h-[380px] bg-[#081B33] overflow-hidden flex items-center py-12 lg:py-14">
        <img
          src={heroImage}
          alt="Perfect Building Construction gallery showcase"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#081B33]/95 via-[#081B33]/80 to-[#081B33]/35" />
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint" />

        <div className="relative z-10 container-pbc h-full flex items-center">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm mb-4">
              OUR GALLERY
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Spaces That Inspire{" "}
              <span className="text-[#F4B400]">Great Living</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-200 leading-7 max-w-xl">
              Explore our gallery of completed projects, stunning designs, and
              construction milestones that define our commitment to excellence.
            </p>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mt-6 text-sm">
              <Link
                to="/"
                className="text-[#F4B400] hover:text-white transition"
              >
                Home
              </Link>
              <ChevronRight size={16} className="text-gray-400" />
              <span className="text-white font-medium">Gallery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
        <div className="container-pbc">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map((category) => {
              const Icon = categoryIcons[category] || LayoutGrid;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border cursor-pointer ${
                    isActive
                      ? "bg-[#F4B400] text-[#081B33] border-[#F4B400] shadow-md"
                      : "bg-white dark:bg-[#0F213B] text-[#081B33] dark:text-slate-100 border-gray-200 dark:border-white/15 hover:border-[#F4B400] hover:shadow-sm"
                  }`}
                >
                  <Icon size={16} />
                  {category}
                </button>
              );
            })}
          </div>

          {/* Count */}
          <p className="text-center text-sm text-gray-500 dark:text-slate-400 mb-8">
            Showing{" "}
            <span className="font-semibold text-[#081B33] dark:text-white">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "image" : "images"}
            {activeCategory !== "All Images" ? ` in ${activeCategory}` : ""}
          </p>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-[#081B33] aspect-[4/3] text-left cursor-pointer"
                aria-label={`View full image: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Top Category Badge */}
                <span className="absolute top-3 left-3 bg-[#F4B400] text-[#081B33] text-xs font-semibold px-3 py-1 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </span>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#081B33]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-5 text-center text-white">
                  <div className="w-12 h-12 rounded-full border-2 border-[#F4B400] flex items-center justify-center mb-3 text-[#F4B400] transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn size={22} />
                  </div>
                  <p className="font-bold text-base leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-300 mt-1 flex items-center gap-1">
                    <MapPin size={12} className="text-[#F4B400]" />
                    {item.location}
                  </p>
                  <span className="text-[11px] uppercase tracking-widest text-[#F4B400] mt-3 font-semibold">
                    View Full Image
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative bg-[#081B33] dark:bg-[#050D1A] py-14 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint" />
        <div className="relative container-pbc flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center md:text-left flex-col sm:flex-row">
            <div className="w-14 h-14 rounded-full border-2 border-[#F4B400] flex items-center justify-center text-[#F4B400] shrink-0">
              <PhoneCall size={24} />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                Like What You See?
              </h2>
              <p className="text-gray-300 mt-1">
                Let&apos;s build something extraordinary together.
              </p>
            </div>
          </div>

          <Link
            to="/quote"
            className="bg-[#F4B400] hover:bg-white text-[#081B33] font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-3 transition whitespace-nowrap"
          >
            GET FREE CONSULTATION
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#081B33]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          {/* Close */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close gallery preview"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#F4B400] hover:text-[#081B33] text-white flex items-center justify-center transition cursor-pointer"
          >
            <X size={22} />
          </button>

          {/* Prev */}
          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-[#F4B400] hover:text-[#081B33] text-white flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          {/* Content */}
          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain"
            />
            <div className="mt-5 text-center text-white">
              <span className="inline-block bg-[#F4B400] text-[#081B33] text-xs font-bold px-3 py-1 rounded-full mb-2">
                {activeItem.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold">
                {activeItem.title}
              </h3>
              <p className="text-sm text-gray-300 mt-1 flex items-center justify-center gap-1.5">
                <MapPin size={14} className="text-[#F4B400]" />
                {activeItem.location} · Image {lightboxIndex + 1} of{" "}
                {filteredItems.length}
              </p>
            </div>
          </div>

          {/* Next */}
          {filteredItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-[#F4B400] hover:text-[#081B33] text-white flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default Gallery;
