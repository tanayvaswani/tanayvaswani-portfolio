import { projectsContent } from "@/components/projects/project-content";

import ProjectCard from "@/components/projects/project-card";
import HeroSection from "@/components/hero/hero-section";

const Home = () => {
  return (
    <main className="pt-16 flex flex-col items-center justify-center">
      {/* Main */}
      <HeroSection />

      {/* Experience */}

      <ul className="flex flex-col items-center justify-center w-full gap-6">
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
