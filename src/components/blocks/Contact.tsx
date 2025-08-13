import SectionHeading from "../commons/SectionHeading";
import ContactForm from "../commons/ContactForm";
function Contact() {
  return (
    <section id="contact" className="py-16 px-8">
      <div className="container mx-auto">
        <SectionHeading
          title="Contact"
          description="Lets get in touch and talk about your next project."
          showDivider={true}
        />
        <ContactForm />
      </div>
    </section>
  );
}

export default Contact;