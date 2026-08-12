// import { Maximize2 } from "lucide-react";

// import image1 from "../../assets/gallery/project1.jpg";
// import image2 from "../../assets/gallery/project2.jpg";
// import image3 from "../../assets/gallery/project3.jpg";
// import image4 from "../../assets/gallery/project4.jpg";
// import image5 from "../../assets/gallery/project5.jpg";
// import image6 from "../../assets/gallery/project6.jpg";

// const galleryImages = [
//   {
//     id: 1,
//     image: image1,
//     title: "Luxury Residential Project",
//     category: "Residential",
//   },
//   {
//     id: 2,
//     image: image2,
//     title: "Modern Interior Design",
//     category: "Interior",
//   },
//   {
//     id: 3,
//     image: image3,
//     title: "Commercial Building",
//     category: "Commercial",
//   },
//   {
//     id: 4,
//     image: image4,
//     title: "Premium Living Space",
//     category: "Interior",
//   },
//   {
//     id: 5,
//     image: image5,
//     title: "Modern Villa",
//     category: "Residential",
//   },
//   {
//     id: 6,
//     image: image6,
//     title: "Completed Construction",
//     category: "Construction",
//   },
// ];

// const GalleryGrid = () => {
//   return (
//     <section className="bg-white py-20">

//       <div className="max-w-7xl mx-auto px-6 lg:px-8">

//         {/* Section Header */}
//         <div className="max-w-2xl mb-12">

//           <div className="flex items-center gap-3 mb-4">
//             <span className="w-10 h-[2px] bg-[#F4B400]" />

//             <span className="text-[#F4B400] uppercase tracking-wider text-sm font-semibold">
//               OUR WORK
//             </span>
//           </div>

//           <h2 className="text-4xl md:text-5xl font-bold text-[#081B33]">
//             A Glimpse Into Our
//             <span className="text-[#F4B400]"> Work</span>
//           </h2>

//           <p className="mt-5 text-gray-600 text-lg leading-relaxed">
//             Explore our collection of residential, commercial,
//             interior and construction projects.
//           </p>

//         </div>


//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//           {galleryImages.map((item) => (

//             <div
//               key={item.id}
//               className="
//                 group
//                 relative
//                 overflow-hidden
//                 rounded-2xl
//                 bg-gray-100
//                 shadow-md
//                 hover:shadow-2xl
//                 transition-all
//                 duration-500
//               "
//             >

//               {/* Image */}
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="
//                   w-full
//                   h-[320px]
//                   object-cover
//                   transition-transform
//                   duration-700
//                   group-hover:scale-110
//                 "
//               />


//               {/* Gradient Overlay */}
//               <div
//                 className="
//                   absolute
//                   inset-0
//                   bg-gradient-to-t
//                   from-[#081B33]/90
//                   via-[#081B33]/20
//                   to-transparent
//                   opacity-0
//                   group-hover:opacity-100
//                   transition-opacity
//                   duration-500
//                 "
//               />


//               {/* Category */}
//               <span
//                 className="
//                   absolute
//                   top-5
//                   left-5
//                   bg-[#F4B400]
//                   text-[#081B33]
//                   px-4
//                   py-2
//                   rounded-full
//                   text-xs
//                   font-bold
//                   uppercase
//                   tracking-wide
//                 "
//               >
//                 {item.category}
//               </span>


//               {/* View Button */}
//               <div
//                 className="
//                   absolute
//                   top-5
//                   right-5
//                   w-11
//                   h-11
//                   rounded-full
//                   bg-white/95
//                   flex
//                   items-center
//                   justify-center
//                   opacity-0
//                   scale-75
//                   group-hover:opacity-100
//                   group-hover:scale-100
//                   transition-all
//                   duration-500
//                 "
//               >
//                 <Maximize2
//                   size={18}
//                   className="text-[#081B33]"
//                 />
//               </div>


//               {/* Bottom Content */}
//               <div
//                 className="
//                   absolute
//                   bottom-0
//                   left-0
//                   right-0
//                   p-6
//                   translate-y-5
//                   opacity-0
//                   group-hover:translate-y-0
//                   group-hover:opacity-100
//                   transition-all
//                   duration-500
//                 "
//               >

//                 <h3 className="text-xl font-bold text-white">
//                   {item.title}
//                 </h3>

//                 <p className="mt-1 text-gray-300 text-sm">
//                   Perfect Building Construction
//                 </p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </section>
//   );
// };

// export default GalleryGrid;