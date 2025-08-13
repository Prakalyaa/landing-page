interface SectionHeadingProps {
  title: string;
  description?: string;
  showDivider?: boolean;
}
function SectionHeading(props: SectionHeadingProps) {
  const { title, description, showDivider } = props;
  return (
    <div className="pb-4">
      <h2 className=" text-2xl py-4">{title}</h2>
      {showDivider && <hr className="border-gray-200 mb-4" />}
      {description && <p className="py-2">{description}</p>}
    </div>
  );
}

export default SectionHeading;
