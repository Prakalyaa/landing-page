interface ProjectCardProps {
  title: string;
  imageUrl: string;
}
function ProjectCard(props: ProjectCardProps) {
  const { title, imageUrl } = props;
  return (
    <div className="bg-white overflow-hidden relative">
      <img src={imageUrl} alt={title} className="w-full h-48 oject-cover"/>
      <div className="bg-black text-white px-4 py-1.5 absolute top-0 left-0 z-30">
        <p>{title}</p>
      </div>
    </div>
  );
}

export default ProjectCard;