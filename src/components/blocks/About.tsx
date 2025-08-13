import AboutCard, { type AboutCardProps }from "../commons/AboutCard";
import SectionHeading from "../commons/SectionHeading";
interface AboutProps {
  AboutArray: AboutCardProps[];
}
function About(props: AboutProps) {
  const { AboutArray } = props;
  return (
    <section id="about" className="py-10 px-8">
      <div className="container mx-auto">
        <SectionHeading title="About" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."showDivider={true}/>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AboutArray.map((About, index) => (
            <AboutCard
              key={index}
              imageUrl={About.imageUrl}
              name={About.name}
              designation={About.designation}
              description={About.description}
              buttontext={About.buttontext}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;