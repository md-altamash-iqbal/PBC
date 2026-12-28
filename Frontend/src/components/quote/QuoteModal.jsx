import { useState } from "react";
import { X, Phone, Mail, MapPin } from "lucide-react";

const QuoteModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    projectType: "",
    service: "",
    budget: "",
    startDate: "",
    message: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Quote Request:", formData);

    alert("Thank you! Your quotation request has been submitted.");

    onClose();

    setFormData({
      name: "",
      phone: "",
      email: "",
      location: "",
      projectType: "",
      service: "",
      budget: "",
      startDate: "",
      message: "",
    });
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="
          relative
          w-full
          max-w-4xl
          max-h-[90vh]
          overflow-y-auto
          bg-white
          rounded-2xl
          shadow-2xl
        "
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="bg-[#081B33] px-6 md:px-8 py-6 rounded-t-2xl">
          <button
            onClick={onClose}
            className="
              absolute
              top-4
              right-4
              w-9
              h-9
              rounded-full
              bg-white/10
              text-white
              flex
              items-center
              justify-center
              hover:bg-[#F4B400]
              hover:text-[#081B33]
              transition
            "
          >
            <X size={20} />
          </button>

          <p className="text-[#F4B400] text-sm uppercase tracking-[3px] font-semibold">
            GET A QUOTE
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
            Request a Free Quotation
          </h2>

          <p className="text-gray-300 mt-2 text-sm md:text-base">
            Tell us about your project and our team will get back to you.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8">

          {/* Customer Details */}
          <h3 className="text-xl font-bold text-[#081B33] mb-5">
            Your Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  outline-none
                  focus:border-[#F4B400]
                  focus:ring-1
                  focus:ring-[#F4B400]
                "
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 XXXXX XXXXX"
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  outline-none
                  focus:border-[#F4B400]
                  focus:ring-1
                  focus:ring-[#F4B400]
                "
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  outline-none
                  focus:border-[#F4B400]
                  focus:ring-1
                  focus:ring-[#F4B400]
                "
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Project Location *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Patna, Bihar"
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  outline-none
                  focus:border-[#F4B400]
                  focus:ring-1
                  focus:ring-[#F4B400]
                "
              />
            </div>

          </div>

          {/* Project Details */}
          <h3 className="text-xl font-bold text-[#081B33] mt-8 mb-5">
            Project Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Project Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Project Type *
              </label>

              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  bg-white
                  outline-none
                  focus:border-[#F4B400]
                "
              >
                <option value="">Select project type</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Renovation">Renovation</option>
                <option value="Interior">Interior</option>
              </select>
            </div>

            {/* Service */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Required *
              </label>

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  bg-white
                  outline-none
                  focus:border-[#F4B400]
                "
              >
                <option value="">Select service</option>
                <option value="Construction">
                  Construction Services
                </option>
                <option value="Architectural Design">
                  Architectural Design
                </option>
                <option value="Structural Design">
                  Structural Design
                </option>
                <option value="Interior Design">
                  Interior Design
                </option>
                <option value="Site Supervision">
                  Site Supervision
                </option>
                <option value="Cost Estimation">
                  Cost Estimation
                </option>
                <option value="Renovation">
                  Renovation
                </option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Estimated Budget
              </label>

              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  bg-white
                  outline-none
                  focus:border-[#F4B400]
                "
              >
                <option value="">Select budget range</option>
                <option value="Below 25 Lakhs">Below ₹25 Lakhs</option>
                <option value="25-50 Lakhs">₹25–50 Lakhs</option>
                <option value="50 Lakhs - 1 Crore">
                  ₹50 Lakhs–1 Crore
                </option>
                <option value="1-3 Crore">₹1–3 Crore</option>
                <option value="Above 3 Crore">Above ₹3 Crore</option>
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Preferred Start Date
              </label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="
                  w-full
                  border border-gray-300
                  rounded-lg
                  px-4 py-3
                  outline-none
                  focus:border-[#F4B400]
                "
              />
            </div>

          </div>

          {/* Message */}
          <div className="mt-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tell Us About Your Project
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Describe your project, requirements, approximate area, etc."
              className="
                w-full
                border border-gray-300
                rounded-lg
                px-4 py-3
                outline-none
                resize-none
                focus:border-[#F4B400]
                focus:ring-1
                focus:ring-[#F4B400]
              "
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="
              mt-7
              w-full
              bg-[#F4B400]
              hover:bg-[#e6a700]
              text-[#081B33]
              font-bold
              py-4
              rounded-lg
              transition
              duration-300
            "
          >
            REQUEST FREE QUOTE
          </button>

          {/* Contact Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-[#F4B400]"
                />
                <span>+91 92294 51145</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-[#F4B400]"
                />
                <span>info@perfectbuildingconstruction.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  className="text-[#F4B400]"
                />
                <span>Danapur, Patna, Bihar</span>
              </div>

            </div>

          </div>

        </form>
      </div>
    </div>
  );
};

export default QuoteModal;