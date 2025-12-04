import ScrollOpacity from "@/common/components/ScrollOpacity";

import Project from "./Project";

const ProjectsList = () => {
  return (
    <section
      className="mt-36 flex w-screen justify-center md:mt-0"
      id="projects"
    >
      <ScrollOpacity>
        <div className="grid grid-cols-1 place-items-center gap-5 md:grid-cols-2 md:gap-10 xl:grid-cols-3">
          <Project
            title="College Search Engine"
            image="/pictures/sikhyaguru.png"
            github="https://github.com/abhishekpanda/Canteen-App"
            demo="https://sikhyaguru.com/"
          />
          <Project
            title="Portfolio Generator"
            image="/pictures/portfolio.png"
            github="https://github.com/Abhishekpanda2026/portfolio-maker"
            demo="https://health-center.vercel.app/team"
          />
          <Project
            title="Resume Builder"
            image="/pictures/resumebuilder.png"
            github="https://github.com/Abhishekpanda2026/Resume-Builder"
            demo="https://mern-admin-frontend-vijaisuria.vercel.app/"
          />
          <Project
            title="Ecommerce Website"
            image="/pictures/ecommerce.png"
            //demo="https://emedicals.000webhostapp.com/"
            demo="nil"
            github="https://github.com/Abhishekpanda2026/ecommerce-webcart-php"
          />
          <Project
            title="Stock Management System"
            image="/pictures/stockmanagement.png"
            github="https://github.com/Abhishekpanda2026/stockmarket-php"
            demo="https://abhishekpanda.github.io/Tower-of-Hanoi/"
          />
          <Project
            title="Consten Business Website"
            image="/pictures/constenbusiness.png"
            github="https://github.com/Abhishekpanda2026/consten"
            demo="https://abhishekpanda.github.io"
            scrollTo
          />
        </div>

        <p className="mt-10 px-10 text-center text-2xl">
          For more projects checkout my{" "}
          <a
            className="text-gradient hover:hover-gradient"
            href="https://github.com/abhishekpanda"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          .
        </p>
      </ScrollOpacity>
    </section>
  );
};

export default ProjectsList;
