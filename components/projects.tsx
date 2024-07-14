import { MoveRightIcon } from "lucide-react";

import { Badge } from "./ui/badge";
import Link from "next/link";

const projects = [
  {
    title: "Project Alpha",
    description: "A revolutionary app for productivity",
    tech: "React, Node.js, MongoDB",
    exclusive: true,
  },
  {
    title: "Beta Website",
    description: "E-commerce platform for digital goods",
    tech: "Next.js, Stripe, PostgreSQL",
    exclusive: false,
  },
  {
    title: "Gamma Mobile",
    description: "Cross-platform mobile app for fitness tracking",
    tech: "React Native, Firebase",
    exclusive: true,
  },
  {
    title: "Delta AI",
    description: "Machine learning solution for data analysis",
    tech: "Python, TensorFlow, AWS",
    exclusive: false,
  },
  {
    title: "Epsilon VR",
    description: "Virtual reality experience for education",
    tech: "Unity, C#, Oculus SDK",
    exclusive: true,
  },
  {
    title: "Zeta IoT",
    description: "Internet of Things platform for smart homes",
    tech: "Raspberry Pi, MQTT, Node-RED",
    exclusive: false,
  },
];

const ProjectsSection = () => {
  return (
    <div className="flex flex-col items-center justify-between w-full gap-6">
      <div className="flex flex-col items-start gap-2 w-full">
        <h1 className="text-3xl font-semibold">Project</h1>
        <p className="text-neutral-700">
          Some of my personal side projects (test data for now).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col justify-between rounded-lg border shadow-sm"
          >
            <div className="border-b px-3 py-1.5 bg-neutral-800 rounded-t-lg">
              <div className="flex items-center gap-2">
                <div className="font-semibold uppercase text-neutral-100">
                  {project.title}
                </div>

                {project.exclusive && (
                  <div
                    className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
                    title="Exclusive Project"
                  ></div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start justify-start h-full gap-2 px-3 py-2">
              <p>{project.description}</p>

              <div className="flex flex-wrap gap-1 pt-5">
                {project.tech.split(",").map((skill, skillIndex) => (
                  <div
                    className="text-xs px-1.5 py-0.5 shadow-sm border border-neutral-950 rounded-full bg-neutral-900 text-neutral-200"
                    key={skillIndex}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t px-3 py-1">
              <div className="w-full flex items-center justify-between">
                <p className="text-sm flex items-center">
                  See more <MoveRightIcon className="ml-2 h-5 w-5" />
                </p>

                <div className="flex items-center gap-2">
                  <Link
                    href={"#"}
                    className="text-sm font-semibold text-blue-500 hover:text-blue-700"
                  >
                    GitHub
                  </Link>

                  <Link
                    href={"#"}
                    className="text-sm font-semibold text-blue-500 hover:text-blue-700"
                  >
                    Live
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
