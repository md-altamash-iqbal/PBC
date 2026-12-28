import { useServices } from "../../context/useServices";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Phone, Mail, MapPin, Send, ArrowRight, Building2 } from "lucide-react";
import { API_BASE_URL } from "../../config/api";

const ContactSection = () => {
  const { services } = useServices();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    location: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const apiRes = await fetch(`${API_BASE_URL}/api/v1/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (apiRes.ok) {
        setStatus("✅ Your message has been sent and saved successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          location: "",
          subject: "",
          message: "",
        });
        setLoading(false);
        setTimeout(() => setStatus(""), 5000);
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
        "⚠️ Could not reach the backend API and EmailJS is not configured. Please call +91 92294 51145 or email perfectbuildingconstruction86@gmail.com directly.",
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
          service: formData.service,
          location: formData.location,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey,
      );

      setStatus("✅ Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        location: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setStatus("");
      }, 5000);
    } catch (err) {
      console.error(err);

      setStatus("❌ Failed to send message. Please try again.");

      setTimeout(() => {
        setStatus("");
      }, 5000);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1628] transition-colors duration-200">
      <div className="container-pbc">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#F4B400] font-semibold uppercase tracking-[5px]">
            Contact Us
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#081B33] dark:text-white mt-4">
            Let's Discuss Your Next Project
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-gray-600 dark:text-slate-300 leading-8">
            Whether you're planning a residential, commercial, or industrial
            project, our experts are ready to guide you from planning to
            completion.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-[#0F213B] border border-transparent dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-5">
            {/* Left Panel */}
            <div className="lg:col-span-2 bg-[#081B33] text-white p-10 lg:p-12">
              <div className="w-20 h-20 rounded-full bg-[#F4B400] flex items-center justify-center mb-8">
                <Building2 size={36} className="text-[#081B33]" />
              </div>

              <h3 className="text-3xl font-bold">Build With Confidence</h3>

              <p className="mt-5 text-gray-300 leading-8">
                We provide complete construction solutions including planning,
                architecture, structural design, turnkey execution, renovation,
                and project management.
              </p>

              <div className="mt-10 space-y-8">
                {/* Phone */}
                <div className="flex gap-4">
                  <Phone className="text-[#F4B400] shrink-0 mt-1" />

                  <div>
                    <h4 className="font-semibold">Phone</h4>

                    <a
                      href="tel:+919229451145"
                      className="text-gray-300 hover:text-[#F4B400] transition"
                    >
                      +91 92294 51145
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <Mail className="text-[#F4B400] shrink-0 mt-1" />

                  <div>
                    <h4 className="font-semibold">Email</h4>

                    <a
                      href="mailto:perfectbuildingconstruction86@gmail.com"
                      className="text-gray-300 hover:text-[#F4B400] transition [overflow-wrap:anywhere]"
                    >
                      perfectbuildingconstruction86@
                      <wbr />
                      gmail.com
                    </a>
                  </div>
                </div>

                {/* Office Address */}

                <div className="flex gap-4">
                  <MapPin className="text-[#F4B400] shrink-0 mt-1" />

                  <div>
                    <h4 className="font-semibold">Office Address</h4>

                    <p className="text-gray-300 leading-7">
                      Perfect Building Construction
                      <br />
                      Shop No. 212, Laxmi Narayan Market
                      <br />
                      Near Ram Janki Chowk,
                      <br />
                      Badi Khagaul, Danapur
                      <br />
                      Patna, Bihar – 801105
                      <br />
                      India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="lg:col-span-3 p-10 lg:p-12">
              <form onSubmit={sendEmail} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 hover:border-[#F4B400] focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition-all duration-300"
                  />

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 hover:border-[#F4B400] focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition-all duration-300"
                  >
                    <option value="">Select Service</option>
                    {services.map(service => (
                      <option key={service.id} value={service.title}>{service.title}</option>
                    ))}
                    <option value="Other">Other / General inquiry</option>
                  </select>
                </div>

                <input
                  type="text"
                  name="location"
                  placeholder="Project Location (City / Area)"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 hover:border-[#F4B400] focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition-all duration-300"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 hover:border-[#F4B400] focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition-all duration-300"
                />

                <textarea
                  rows={6}
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 dark:border-white/15 rounded-xl px-5 py-4 bg-gray-50 dark:bg-[#0A192F] text-[#081B33] dark:text-white dark:placeholder:text-slate-400 resize-none focus:bg-white dark:focus:bg-[#081B33] focus:border-[#F4B400] focus:ring-2 focus:ring-[#F4B400]/30 outline-none transition"
                />
                {status && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${
                      status.includes("success")
                        ? "bg-green-100 text-green-700 border border-green-200 dark:bg-green-900/40 dark:text-green-200 dark:border-green-700/50"
                        : status.includes("not configured") ||
                            status.includes("Could not reach")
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
                  className="bg-[#F4B400] hover:bg-[#081B33] hover:text-white text-[#081B33] px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-3 transition-all duration-300"
                >
                  <Send size={18} />
                  {loading ? "Sending..." : "Send Message"}
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
