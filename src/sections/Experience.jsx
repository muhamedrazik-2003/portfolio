import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const responsibilities = [
  {
    title: "Frontend Development",
    items: [
      "Rebuilt the platform frontend using React and Vite following a complete redesign, implementing the designs with shadcn/ui.",
      "Developed reusable UI components used by other developers across the team.",
    ],
  },
  {
    title: "Real-time Communication",
    items: [
      "Built direct and group messaging using Socket.io, including role-based group creation, optimistic updates, automatic retries and unread tracking.",
      "Implemented audio and video calling using AWS Chime SDK, with screen sharing, active speaker detection and device management.",
    ],
  },
  {
    title: "Backend & Integrations",
    items: [
      "Developed Node.js and Express.js APIs for studio and agency creation and other core modules.",
      "Designed Mongoose schemas for major application documents.",
      "Integrated AWS Rekognition for face verification and Google Gemini for AI-powered document scanning.",
      "Implemented a resumable onboarding flow with invitation-based registration and multi-stage verification.",
    ],
  },
  {
    title: "Deployment & Infrastructure",
    items: [
      "Deployed the backend using AWS EC2 and hosted frontend assets on S3, with CloudFront and Route 53.",
      "Configured GitHub Actions CI/CD pipelines to automate frontend and backend deployments.",
    ],
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Vite",
  "Tailwind CSS",
  "shadcn/ui",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "Socket.io",
  "AWS Chime",
  "AWS Rekognition",
  "Google Gemini",
  "AWS EC2",
  "AWS S3",
  "CloudFront",
  "GitHub Actions",
];

function Experience() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="experience"
      className="w-full max-w-6xl px-6 md:px-20 md:mt-35 mx-auto space-y-10"
    >
      <h2 className="font-semibold tracking-tight">Work & Contributions.</h2>

      <article className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-5 md:gap-10">
          {/* Date */}
          <div className="text-sm text-muted-foreground space-y-4 mt-1">
            <img
              src="/experience company icons/eaarth_app_logo.png"
              alt="eaarth ltd icon"
              className="w-28"
            />

            <div className="flex flex-col gap-1">
              <span>November 2025 – June 2026</span>
              <span>8 months</span>
            </div>
          </div>

          {/* Main content */}
          <div className="space-y-6">
            <header className="space-y-2">
              <h3 className="text-xl font-semibold tracking-tight">
                Software Developer | Full Stack (MERN)
              </h3>

              <p className="text-sm text-muted-foreground">
                Eaarth Ltd <span className="mx-1">·</span>
                Mumbai, India (Remote)
              </p>

              <p className="pt-3 text-sm leading-7 tracking-normal text-pretty text-muted-foreground">
                Worked on a pre-launch film production management platform as
                part of a five-person startup team. Contributed across frontend
                and backend development, building features for production
                workflows, crew onboarding and real-time communication.
              </p>
            </header>

            {/* Toggle button */}
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="experience-details"
              onClick={() => setExpanded((prev) => !prev)}
              className={`inline-flex items-center gap-2 text-sm font-medium hover:text-foreground transition-colors text-primary/70`}
            >
              {expanded ? "Show less" : "Show more"}

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Expand / Collapse */}
        <div
          id="experience-details"
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
            expanded
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
          aria-hidden={!expanded}
        >
          <div className="min-h-0 overflow-hidden space-y-8">
            {responsibilities.map((group) => (
              <div
                key={group.title}
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 items-start"
              >
                <h4 className="text-sm font-medium mt-1">{group.title}</h4>

                <ul className="space-y-1.5 pl-4 list-disc marker:text-muted-foreground">
                  {group.items.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm leading-7 text-muted-foreground pl-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Technologies */}
            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 items-start">
              <h4 className="text-sm font-medium">Technologies</h4>

              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Experience;
