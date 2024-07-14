import AboutMeSection from "@/components/about-me";
import ExperienceSection from "@/components/experience";
import IntroSection from "@/components/intro";
import ProjectsSection from "@/components/projects";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-12 items-start justify-start">
      <IntroSection />
      <AboutMeSection />
      <ExperienceSection />
      <ProjectsSection />

      {/* <BlogsSection /> */}

      {/* <SkillsSection /> */}

      {/* <ContactMeSection /> */}
    </div>
  );
};

export default HomePage;
