import ContactHero from "../components/contact/ContactHero";
import ContactCards from "../components/contact/ContactCard";
import ContactForm from "../components/contact/ContactForm";
import MapSection from "../components/contact/MapSection"

const Contact = () => {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactForm />
      <MapSection />
    </>
  );
};

export default Contact;