const experiences = [
  {
    title: "DevOps Mentor | Core Team Member",
    company: "Google Developer Students Club, MAIT, New Delhi",
    duration: "Aug 2023 - Jun 2024",
    description: [
      "Conducted various offline and online sessions on stuff like Linux, Networking, Version Control, CI/CD, Cloud Computing, Containerization, etc.",
    ],
  },
  {
    title: "DevOps Mentor | Core Team Member",
    company: "Google Developer Students Club, MAIT, New Delhi",
    duration: "Aug 2023 - Jun 2024",
    description: [
      "Conducted various offline and online sessions on stuff like Linux, Networking, Version Control, CI/CD, Cloud Computing, Containerization, etc.",
    ],
  },
  {
    title: "DevOps Mentor | Core Team Member",
    company: "Google Developer Students Club, MAIT, New Delhi",
    duration: "Aug 2023 - Jun 2024",
    description: [
      "Conducted various offline and online sessions on stuff like Linux, Networking, Version Control, CI/CD, Cloud Computing, Containerization, etc.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <div className="flex flex-col items-center justify-between w-full gap-6">
      <div className="flex flex-col items-start gap-2 w-full">
        <h1 className="text-3xl font-semibold">Experience</h1>
      </div>

      <div className="flex flex-col w-full gap-3">
        {experiences.map((experience, index) => (
          <div key={index} className="flex">
            <div className="relative flex flex-col items-center mr-3">
              <div
                className={`w-2 h-2 rounded-full bg-neutral-900 z-10 mt-2.5`}
              ></div>

              {index !== experiences.length && (
                <div className="h-full border-l border-neutral-600 absolute top-5"></div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {experience.title}
              </h3>
              <p className="text-gray-700">{experience.company}</p>
              <p className="text-gray-500">{experience.duration}</p>
              <div className="flex flex-col gap-1 text-gray-700 mt-1">
                {experience.description.map((line, index) => (
                  <p className="" key={index}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
