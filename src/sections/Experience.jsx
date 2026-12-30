import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const experiencesAndEducationDetials = [
  {
    title: " Software Developer | Full Stack (MERN)",
    location: " Mumbai, India (Remote)",
    organisation: "Eaarth Ltd",
    logoUrl: "/experience company icons/eaarth_app_logo.png",
    duration: "Nov 2025 – June 2026",
    durationRange: "8 months",
    summary:
      " Worked on a pre-launch film production management platform as part of a five-person startup team. Contributed across frontend and backend development, building features for production workflows, crew onboarding and real-time communication.",
    description: [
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
    ],
    technologies: [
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
    ],
  },
  {
    title: "Freelance Full Stack Developer - Spring Rose",
    organisation: "Spring Rose",
    location: "Client Project · Remote",
    logoUrl: "/experience company icons/spring_rose_logo.png",
    logoUrlClassOverride: "h-8",
    duration: "Aug 2025 – Oct 2025",
    durationRange: "3 months",
    summary:
      "Co-developed and delivered a MERN e-commerce platform for a flower retailer, working with one other developer. Focused on frontend development, payment integration, administration features and deployment.",
    description: [
      {
        title: "Frontend Development & Design",
        items: [
          "Designed most of the platform's UI around the client's chosen theme and redesigned the original logo.",
          "Developed the product catalogue with Cloudinary image handling.",
        ],
      },
      {
        title: "Payment Integration",
        items: [
          "Integrated Stripe Checkout with webhook-based payment handling and refund functionality.",
          "Implemented a failsafe for missed payment webhooks, allowing administrators to receive notifications and manually create orders using backup data stored in MongoDB.",
        ],
      },
      {
        title: "Admin Dashboard & Notifications",
        items: [
          "Built an admin dashboard for managing products, customer accounts, orders and refunds.",
          "Implemented comment moderation with removal and customer banning capabilities.",
          "Developed a notification system covering in-app, web push and email notifications.",
        ],
      },
      {
        title: "Deployment & SEO",
        items: [
          "Deployed the frontend on Vercel and backend on DigitalOcean.",
          "Implemented SEO metadata and sitemap generation.",
          "Achieved Lighthouse scores of 100 for SEO and 96 for Performance on desktop.",
        ],
      },
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Cloudinary",
      "Vercel",
      "DigitalOcean",
    ],
  },
  {
    title: "MERN Full Stack Developer Training",
    organisation: "Luminar Technolab",
    logoUrl: "/experience company icons/luminar_logo.png",
    logoUrlClassOverride: "h-10",
    location: "Kozhikode, India",
    duration: "Jan 2025 – Aug 2025",
    durationRange: "6-month course + final project",
    summary:
      "Completed a structured, NACTET-certified MERN stack training programme with Grade A+ in August 2025, followed by a final project period. Developed practical full-stack experience through assigned projects, culminating in the independent development of Servana, a local service marketplace.",
    description: [
      {
        title: "Full Stack Development Training",
        items: [
          "Learned full-stack web development using React, Node.js, Express.js and MongoDB.",
          "Practised building REST APIs and integrating backend services with React interfaces.",
          "Worked on assigned projects to apply component-based development and full-stack application concepts.",
        ],
      },
      {
        title: "Final Project — Servana",
        items: [
          "Independently developed Servana, a local service marketplace, as the programme's final project.",
          "Applied MERN stack concepts to implement authentication, role-based access and service booking functionality.",
        ],
      },
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "Nodemailer",
      "Bootstrap",
    ],
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    organisation: "SEA College of Science, Commerce and Arts",
    logoUrl: "/experience company icons/sea_college_logo.webp",
    logoUrlClassOverride: "h-8",
    location: "Bangalore, India",
    duration: "Sep 2021 – Aug 2024",
    durationRange: "3 years",
    summary:
      "Completed a Bachelor of Computer Applications with a focus on Web Development from SEA College of Science, Commerce and Arts, affiliated with Bangalore North University.",
    description: [],
    technologies: [],
  },
];

function Experience() {
  const [expanded, setExpanded] = useState(null);

  const expandMenu = ({ prev, idx }) => {
    if (prev === null || prev !== idx) setExpanded(idx);

    if (prev === idx) setExpanded(null);
  };

  return (
    <section
      id="experience"
      className="w-full max-w-6xl px-6 md:px-20 mt-30 mx-auto space-y-10"
    >
      <h2 className="font-semibold tracking-tight text-3xl md:text-4xl">
        Experience & Education.
      </h2>

      {experiencesAndEducationDetials.map((content, idx) => {
        const isExpanded = expanded === idx;
        return (
          <article className=" space-y-8 md:space-y-6" key={idx}>
            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-15">
              {/* Date */}
              <div className="text-sm text-muted-foreground flex justify-between  md:block md:space-y-3">
                {content.logoUrl && (
                  <img
                    src={content.logoUrl}
                    alt="eaarth ltd icon"
                    className={`h-6 ${content?.logoUrlClassOverride}`}
                  />
                )}

                <div className="flex flex-col items-end md:items-start gap-1">
                  <span>{content.duration}</span>
                  <span>{content.durationRange}</span>
                </div>
              </div>

              {/* Main content */}
              <div className="space-y-6">
                <header className="space-y-2">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {content.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {content.organisation} <span className="mx-1">·</span>
                    {content.location}
                  </p>

                  <p className="pt-3 text-sm leading-7 tracking-normal text-pretty text-muted-foreground">
                    {content.summary}
                  </p>
                </header>

                {/* Toggle button */}
                {content?.description?.length > 0 && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls="experience-details"
                    onClick={() => expandMenu({ prev: expanded, idx })}
                    className={`inline-flex items-center gap-2 text-sm font-medium hover:text-foreground transition-colors text-primary/70`}
                  >
                    {isExpanded ? "Show less" : "Show more"}

                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Expand / Collapse */}
            <div
              id="experience-details"
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isExpanded
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!isExpanded}
            >
              <div className="min-h-0 overflow-hidden space-y-8">
                {content?.description?.map((group) => (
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
                    {content?.technologies?.map((technology) => (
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
        );
      })}
    </section>
  );
}

export default Experience;
