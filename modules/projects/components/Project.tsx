import Image from "next/image";
import { BsGithub, BsGlobe } from "react-icons/bs";

interface Props {
  title: string;
  description?: string;
  github?: string;
  demo?: string;
  scrollTo?: boolean;
  image?: string;
}

const Project = ({ title, demo, description, github, scrollTo, image }: Props) => {
  return (
    <div
      className="group flex h-max w-72 flex-col rounded-3xl bg-[#1f1f1f] p-5 md:h-80 lg:h-[24rem] lg:w-96 lg:p-10 transform transition-all duration-300 hover:scale-105 hover:rotate-1 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2"
      id={scrollTo ? "projects" : undefined}
    >
      <p className="text-lg text-white lg:text-2xl transform transition-transform duration-300 group-hover:translate-x-1">{title}</p>

      <div className="my-4 h-px w-full bg-zinc-500 lg:my-5" />

      {image ? (
        <div className="flex justify-center mb-4 flex-grow perspective-1000">
          <Image 
            src={image} 
            alt={title} 
            width={300} 
            height={200} 
            className="rounded-lg object-contain w-full h-auto max-h-48 transform transition-transform duration-300 group-hover:rotate-3"
          />
        </div>
      ) : (
        <p className="flex-1 font-sans text-sm text-zinc-400 lg:text-base">
          {description}
        </p>
      )}

      <div className="mt-3 flex gap-3 md:mt-0">
        {github && (
          <a
            className="project-btn transform transition-all duration-300 hover:scale-110 hover:shadow-lg"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            <BsGithub />
            Github
          </a>
        )}

        {demo && (
          <a
            className={`project-btn transform transition-all duration-300 hover:scale-110 hover:shadow-lg ${
              demo === "nil"
                ? "pointer-events-none cursor-no-drop opacity-50"
                : ""
            }`}
            href={demo}
            target="_blank"
            rel="noreferrer"
          >
            <BsGlobe />
            Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default Project;
