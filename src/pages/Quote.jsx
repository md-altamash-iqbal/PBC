import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  ChevronRight,
  FileText,
  UploadCloud,
  ArrowRight,
  SlidersHorizontal,
  ReceiptIndianRupee,
  UserCheck,
  Clock,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ClipboardCheck,
  SearchCheck,
  Users,
  HardHat,
  X,
} from "lucide-react";
import heroImage from "../assets/hero/hero-bg.png";
import { API_BASE_URL } from "../config/api";

const benefits = [
  {
    icon: SlidersHorizontal,
    title: "Customized Solutions",
    desc: "Tailored plans and estimates that fit your plot, requirements, and budget.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Transparent Pricing",
    desc: "No hidden costs—receive a detailed breakdown of materials and stages.",
  },
  {
    icon: UserCheck,
    title: "Expert Consultation",
    desc: "Our experienced engineers guide you at every step of your project.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We value your time and plan milestones for reliable project completion.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Certified materials and engineering supervision throughout construction.",
  },
];

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Share Your Details",
    desc: "Fill out the quote form with your project information.",
  },
  {
    number: "02",
    icon: SearchCheck,
    title: "We Review",
    desc: "Our team reviews your site details and requirements.",
  },
  {
    number: "03",
    icon: ReceiptIndianRupee,
    title: "Get Quotation",
    desc: "Receive a detailed and transparent cost estimate.",
  },
  {
    number: "04",
    icon: Users,
    title: "Consultation",
    desc: "Discuss the plan and timeline with our experts.",
  },
  {
    number: "05",
    icon: HardHat,
    title: "Start Your Project",
    desc: "Approve the quote and we begin building.",
  },
];

const Quote = () => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [files, setFiles] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    area: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addFiles = (selected) => {
    const valid = Array.from(selected).filter((f) => f.size <= 10 * 1024 * 1024);
    if (valid.length < selected.length) {
      setStatus("⚠️ Some files exceeded the 10MB limit and were skipped.");
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 5));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setStatus("⚠️ Please confirm you agree to proceed with your quote inquiry.");
      return;
    }

    setLoading(true);
    setStatus("");

    // Primary: submit to Java Spring Boot backend with real multipart file uploads
    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("projectType", formData.projectType);
      payload.append("location", formData.location);
      payload.append("budget", formData.budget || "");
      payload.append("areaSqFt", formData.area || "");
      payload.append("description", formData.description);
      files.forEach((file) => payload.append("files", file));

      const apiRes = await fetch(`${API_BASE_URL}/api/v1/quotes`, {
        method: "POST",
        body: payload,
      });

      if (apiRes.ok) {
        setStatus(
          "✅ Your quote request and attachments have been saved successfully!",
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "",
          location: "",
          budget: "",
          area: "",
          description: "",
        });
        setFiles([]);
        setAgreed(false);
        setLoading(false);
        return;
      }
    } catch {
      // Backend offline — fall through to EmailJS if configured
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus(
        "⚠️ Could not reach the Spring Boot backend API and EmailJS is not configured yet. Please call +91 92294 51145 or chat on WhatsApp.",
      );
      setLoading(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.projectType,
          location: formData.location,
          subject: `Quote Request: ${formData.projectType} (${formData.area} Sq. Ft.)`,
          message: `Budget: ${formData.budget || "Not specified"}\nArea: ${formData.area} Sq. Ft.\nFiles selected: ${files.map((f) => f.name).join(", ") || "None"}\n\n${formData.description}`,
        },
        publicKey,
      );

      setStatus("✅ Your quote request has been sent successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
        area: "",
        description: "",
      });
      setFiles([]);
      setAgreed(false);
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative min-h-[340px] lg:min-h-[380px] bg-[#081B33] overflow-hidden flex items-center py-12 pb-20 lg:py-14 lg:pb-24">
        <img
          src={heroImage}
          alt="Request a construction quote"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#081B33]/95 via-[#081B33]/80 to-[#081B33]/35" />
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-blueprint" />

        <div className="relative z-10 container-pbc h-full flex items-center">
          <div className="max-w-2xl text-white">
            <div className="flex items-center gap-2 text-sm mb-5">
              <Link
                to="/"
                className="text-[#F4B400] hover:text-white transition"
              >
                Home
              </Link>
              <ChevronRight size={16} className="text-gray-400" />
              <span className="text-white font-medium">Get a Quote</span>
            </div>

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm mb-3">
              GET A QUOTE
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Let&apos;s Build Something{" "}
              <span className="text-[#F4B400]">Extraordinary</span> Together
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-200 leading-7 max-w-xl">
              Share your project details with us and our team will prepare a
              customized quotation tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Card */}
      <section className="py-16 bg-[#F8FAFC] dark:bg-[#0B1628] -mt-12 relative z-20 transition-colors duration-200">
        <div className="container-pbc">
          <div className="bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-12">
            {/* Left Form */}
            <div className="lg:col-span-7 xl:col-span-8 p-8 sm:p-10 lg:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-[#081B33] text-[#F4B400] flex items-center justify-center shrink-0">
                  <FileText size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#081B33] dark:text-white">
                    Project Information
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-slate-400">
                    Fill in the details below and our team will get back to you.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  >
                    <option value="">Project Type *</option>
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Architectural Consultancy</option>
                    <option>Structural Design</option>
                    <option>Interior Design</option>
                    <option>Renovation &amp; Remodeling</option>
                    <option>Cost Estimation</option>
                  </select>
                </div>

                <input
                  type="text"
                  name="location"
                  placeholder="Project Location (City / Area) *"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                />

                <div className="grid sm:grid-cols-2 gap-5">
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  >
                    <option value="">Estimated Budget</option>
                    <option>Under ₹15 Lakhs</option>
                    <option>₹15 Lakhs – ₹35 Lakhs</option>
                    <option>₹35 Lakhs – ₹75 Lakhs</option>
                    <option>₹75 Lakhs – ₹1.5 Crore</option>
                    <option>Above ₹1.5 Crore</option>
                  </select>
                  <input
                    type="text"
                    name="area"
                    placeholder="Project Area (Sq. Ft.) *"
                    value={formData.area}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />
                </div>

                <textarea
                  rows={5}
                  name="description"
                  placeholder="Project Description * — Tell us about your requirements, floors, style preferences, or timeline..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition resize-none"
                />

                {/* File Dropzone */}
                <div>
                  <p className="text-sm font-semibold text-[#081B33] dark:text-white">
                    Upload Files (Optional)
                  </p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mb-2">
                    Attach drawings, floor plans, or reference images (PDF, JPG,
                    PNG up to 10MB).
                  </p>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      addFiles(e.dataTransfer.files);
                    }}
                    className="border-2 border-dashed border-gray-300 dark:border-white/20 hover:border-[#F4B400] rounded-xl p-6 text-center bg-gray-50 dark:bg-[#0A192F] transition"
                  >
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <UploadCloud size={28} className="text-[#081B33] dark:text-[#F4B400]" />
                      <span className="text-sm text-gray-600 dark:text-slate-300">
                        Drag &amp; drop files here or
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-1.5 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-[#0F213B] hover:border-[#081B33] dark:hover:border-[#F4B400] text-sm font-semibold text-[#081B33] dark:text-white cursor-pointer transition"
                      >
                        Choose Files
                      </button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => addFiles(e.target.files)}
                    />
                    {files.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-left max-w-md mx-auto">
                        {files.map((file, idx) => (
                          <li
                            key={`${file.name}-${idx}`}
                            className="flex items-center justify-between bg-white dark:bg-[#0F213B] px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/15 text-xs text-gray-700 dark:text-slate-200"
                          >
                            <span className="truncate">{file.name}</span>
                            <button
                              type="button"
                              onClick={() => removeFile(idx)}
                              aria-label={`Remove ${file.name}`}
                              className="text-gray-400 hover:text-red-600 ml-2 cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#F4B400]"
                  />
                  <span>
                    I consent to Perfect Building Construction contacting me
                    regarding this project quote request.
                  </span>
                </label>

                {status && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${
                      status.includes("success")
                        ? "bg-green-100 text-green-700 border border-green-200 dark:bg-green-900/40 dark:text-green-200 dark:border-green-700/50"
                        : status.includes("not configured") ||
                            status.includes("Could not reach") ||
                            status.includes("limit") ||
                            status.includes("consent") ||
                            status.includes("confirm")
                          ? "bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700/50"
                          : "bg-red-100 text-red-700 border border-red-200 dark:bg-red-900/40 dark:text-red-200 dark:border-red-700/50"
                    }`}
                  >
                    {status}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F4B400] hover:bg-[#081B33] hover:text-white text-[#081B33] font-bold py-4 rounded-xl inline-flex items-center justify-center gap-3 transition cursor-pointer disabled:opacity-60"
                >
                  {loading ? "SUBMITTING..." : "SUBMIT REQUEST"}
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Right Info Column */}
            <div className="lg:col-span-5 xl:col-span-4 bg-[#081B33] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">
                  Why Get A Quote From Us?
                </h3>
                <div className="space-y-5">
                  {benefits.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4">
                        <div className="w-11 h-11 rounded-lg border border-[#F4B400]/50 text-[#F4B400] flex items-center justify-center shrink-0">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-base">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-300 leading-5 mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h4 className="font-bold text-lg">Need Help?</h4>
                <p className="text-xs text-gray-300 mt-1 mb-5">
                  Our team is ready to assist you.
                </p>

                <div className="space-y-4 text-sm">
                  <a
                    href="tel:+919229451145"
                    className="flex items-start gap-3 hover:text-[#F4B400] transition"
                  >
                    <Phone size={18} className="text-[#F4B400] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">+91 92294 51145</p>
                      <p className="text-xs text-gray-400">
                        Mon – Sat: 9:00 AM – 6:00 PM
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:perfectbuildingconstruction86@gmail.com"
                    className="flex items-start gap-3 hover:text-[#F4B400] transition"
                  >
                    <Mail size={18} className="text-[#F4B400] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-semibold [overflow-wrap:anywhere] text-xs sm:text-sm">
                        perfectbuildingconstruction86@
                        <wbr />
                        gmail.com
                      </p>
                      <p className="text-xs text-gray-400">
                        We&apos;ll reply as soon as possible
                      </p>
                    </div>
                  </a>
                </div>

                <a
                  href="https://wa.me/919229451145"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full border border-[#F4B400]/60 hover:bg-[#F4B400] hover:text-[#081B33] text-white font-semibold py-3 rounded-lg inline-flex items-center justify-center gap-2 text-sm transition"
                >
                  <MessageCircle size={17} />
                  CHAT ON WHATSAPP
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white dark:bg-[#071120] transition-colors duration-200">
        <div className="container-pbc">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold text-sm">
              OUR PROCESS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#081B33] dark:text-white mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-[#F8FAFC] dark:bg-[#0F213B] rounded-2xl p-6 text-center border border-gray-100 dark:border-white/10 hover:shadow-lg transition"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-white dark:bg-[#081B33] shadow flex items-center justify-center text-[#081B33] dark:text-[#F4B400]">
                    <Icon size={24} />
                  </div>
                  <p className="text-[#F4B400] font-bold text-sm mt-4">
                    {step.number}
                  </p>
                  <h3 className="font-bold text-[#081B33] dark:text-white mt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-slate-300 leading-5 mt-2">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Talk To Our Experts Strip */}
      <section className="bg-[#081B33] dark:bg-[#050D1A] text-white py-10 border-b border-white/10">
        <div className="container-pbc grid md:grid-cols-4 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold">Talk To Our Experts</h3>
            <p className="text-xs text-gray-300 mt-1">
              Have questions? Call us directly or visit our office.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={22} className="text-[#F4B400] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Call Us</p>
              <a
                href="tel:+919229451145"
                className="font-semibold hover:text-[#F4B400] transition"
              >
                +91 92294 51145
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={22} className="text-[#F4B400] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Visit Office</p>
              <p className="text-sm font-medium">
                Shop No. 212, Laxmi Narayan Market, Danapur, Patna 801105
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock size={22} className="text-[#F4B400] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-400">Working Hours</p>
              <p className="text-sm font-medium">Mon – Sat: 9:00 AM – 6:00 PM</p>
              <p className="text-xs text-gray-400">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Quote;
