import {
  Phone,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Call Anytime",
    primary: "+91 9229451145",
    secondary: "Mon – Sat: 9:00 AM – 6:00 PM",
    href: "tel:+919229451145",
  },
  {
    icon: Mail,
    title: "Email Us",
    primary: "perfectbuildingconstruction86@gmail.com",
    secondary: "We'll reply within 24 hours",
    href: "mailto:perfectbuildingconstruction86@gmail.com",
  },
  {
    icon: MapPin,
    title: "Visit Office",
    primary: "Danapur, Patna",
    secondary: "Bihar 801105",
    href: "https://maps.google.com/?q=Danapur,Patna,Bihar",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    primary: "Mon – Sat",
    secondary: "9:00 AM – 6:00 PM",
  },
];

const ContactCards = () => {
  return (
    <section className="relative -mt-16 z-20">
      <div className="max-w-screen-xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {cards.map((card, index) => {
            const Icon = card.icon;

            const content = (
              <div className="group bg-white dark:bg-[#0F213B] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 h-full border-t-4 border-transparent hover:border-[#F4B400]">

                <div className="w-16 h-16 rounded-full bg-[#081B33] dark:bg-white/10 text-[#F4B400] flex items-center justify-center group-hover:bg-[#F4B400] group-hover:text-[#081B33] transition-all duration-300">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-[#081B33] dark:text-white mt-6">
                  {card.title}
                </h3>

                <p className="mt-4 font-semibold text-gray-800 dark:text-slate-100 break-words">
                  {card.primary}
                </p>

                <p className="mt-2 text-gray-500 dark:text-slate-400">
                  {card.secondary}
                </p>
              </div>
            );

            return card.href ? (
              <a
                key={index}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  card.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default ContactCards;