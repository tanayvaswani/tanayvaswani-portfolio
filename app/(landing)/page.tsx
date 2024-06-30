import { projectsContent } from "@/components/projects/project-content";

import ProjectCard from "@/components/projects/project-card";
import HeroSection from "@/components/hero/hero-section";

const Home = () => {
  return (
    <main className="pt-12 flex flex-col items-center justify-center md:max-w-screen-lg mx-4 md:mx-auto">
      {/* Main */}
      <HeroSection />

      {/* Experience */}

      <ul className="grid grid-cols-1 md:grid-cols-3 w-full gap-2 my-6">
        {projectsContent.map((card, idx) => {
          return (
            <ProjectCard
              title={card.title}
              description={card.description}
              tags={card.tags}
              key={idx}
              link={card.link}
            />
          );
        })}
      </ul>

      {/* Skills */}
      {/* Map over all the skills content */}

      {/* Contact */}
      {/* Show a contact form */}
    </main>
  );
};

export default Home;
