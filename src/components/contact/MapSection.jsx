import {
  MapPin,
  Navigation,
  Clock,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const MapSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="uppercase tracking-[4px] text-[#F4B400] font-semibold">
            FIND OUR OFFICE
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#081B33]">
            Visit Our Office
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Whether you're planning a residential, commercial, or industrial
            project, our team is always ready to discuss your ideas and provide
            professional construction solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-10 items-stretch">
          {/* Google Map */}

          <div className="overflow-hidden rounded-3xl shadow-2xl border border-gray-200 h-full">
            <iframe
              title="Perfect Building Construction Office"
              src="https://www.google.com/maps?q=Laxmi+Narayan+Market+Near+Ram+Janki+Chowk+Badi+Khagaul+Danapur+Patna+Bihar+801105&output=embed"
              className="w-full h-full min-h-[650px] border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>

          {/* Office Information */}

          {/* Office Information */}

          <div className="bg-[#081B33] rounded-3xl p-8 md:p-10 text-white h-full flex flex-col">
            <h3 className="text-3xl font-bold mb-10">Office Details</h3>

            <div className="space-y-8 flex-1">
              {/* Address */}

              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#F4B400] flex items-center justify-center text-[#081B33]">
                  <MapPin size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2">Office Address</h4>

                  <p className="text-gray-300 leading-7">
                    Shop No. 212 <br />
                    Laxmi Narayan Market <br />
                    Near Ram Janki Chowk <br />
                    Badi Khagaul, Danapur <br />
                    Patna, Bihar – 801105
                  </p>
                </div>
              </div>

              {/* Phone */}

              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#F4B400] flex items-center justify-center text-[#081B33]">
                  <Phone size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2">Call Us</h4>

                  <a
                    href="tel:+919229451145"
                    className="text-gray-300 hover:text-[#F4B400] transition duration-300"
                  >
                    +91 92294 51145
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#F4B400] flex items-center justify-center text-[#081B33]">
                  <Mail size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2">Email Us</h4>

                  <a
                    href="mailto:perfectbuildingconstruction86@gmail.com"
                    className="text-gray-300 hover:text-[#F4B400] transition duration-300 break-all"
                  >
                    perfectbuildingconstruction86@gmail.com
                  </a>
                </div>
              </div>

              {/* Working Hours */}

              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#F4B400] flex items-center justify-center text-[#081B33]">
                  <Clock size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2">Working Hours</h4>

                  <p className="text-gray-300 leading-7">
                    Monday – Saturday <br />
                    9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Button */}

            <a
              href="https://www.google.com/maps/search/?api=1&query=Shop+No+212+Laxmi+Narayan+Market+Near+Ram+Janki+Chowk+Badi+Khagaul+Danapur+Patna+Bihar+801105"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center gap-3 bg-[#F4B400] hover:bg-[#dca000] text-[#081B33] font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <Navigation size={20} />
              Get Directions
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
