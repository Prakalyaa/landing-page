import Button from "../ui/Button";

export interface AboutCardProps {
  imageUrl: string;
  name: string;
  designation: string;
  description: string;
  buttontext: string;
}
function AboutCard(props: AboutCardProps) {
  const {imageUrl, name, designation, description, buttontext } = props;
  return (
    <div className="bg-white">
      <img src={imageUrl} alt={name} className="w-full h-52 oject-cover py-2 saturate-20"/>
      <h3 className="text-black py-2 font-semibold">{name}</h3>
      <p className="text-gray-500 py-2">{designation}</p>
      <p className="py-4">{description}</p>
      <Button variant ="secondary" fullWidth>{buttontext}</Button>
      </div>
  );
}

export default AboutCard;