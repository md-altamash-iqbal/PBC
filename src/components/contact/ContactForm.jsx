import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, Send } from "lucide-react";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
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

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("✅ Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-screen-xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}

          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900"
              alt="Construction"
              className="rounded-2xl shadow-2xl h-[700px] w-full object-cover"
            />
          </div>

          {/* Contact Form */}

          <div className="bg-white rounded-2xl shadow-xl p-10">

            <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
              GET IN TOUCH
            </p>

            <h2 className="text-4xl font-bold text-[#081B33] mt-4">
              Send Us A Message
            </h2>

            <p className="mt-5 text-gray-600 leading-8">
              Fill out the form below and our team will contact you as soon as
              possible.
            </p>

            <form onSubmit={sendEmail} className="mt-10 space-y-6">

              {/* Name & Email */}

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

              </div>

              {/* Phone & Service */}

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                />

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
                >
                  <option value="">Select Service</option>
                  <option>Residential Construction</option>
                  <option>Commercial Construction</option>
                  <option>Architecture</option>
                  <option>Interior Design</option>
                  <option>Renovation</option>
                  <option>Project Consultation</option>
                </select>

              </div>

              {/* Subject */}

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none focus:border-[#F4B400]"
              />

              {/* Message */}

              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                required
                className="w-full border border-gray-300 rounded-lg px-5 py-4 outline-none resize-none focus:border-[#F4B400]"
              />

              {/* Button */}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-3 bg-[#F4B400] hover:bg-[#dca000] text-[#081B33] font-semibold px-8 py-4 rounded-lg transition duration-300 disabled:opacity-60"
              >
                <Send size={18} />

                {loading ? "Sending..." : "SEND MESSAGE"}

                <ArrowRight size={18} />
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactForm;