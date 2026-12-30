import React from "react";
import Hero from "@/sections/Hero";
import { Info } from "lucide-react";
import Experience from "@/sections/Experience";
import Projects from "./sections/Projects";

const skills = [
  // Frontend
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "Redux Toolkit",
  "Zustand",
  "React Router",
  "Tailwind CSS",
  "shadcn/ui",
  "Bootstrap",
  "Axios",

  // Backend
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "REST APIs",
  "JWT Authentication",
  "Role-Based Access Control",
  "Socket.io",
  "Stripe",
  "Google Gemini API",
  "Resend",

  // Cloud & DevOps
  "AWS EC2",
  "AWS S3",
  "AWS CloudFront",
  "AWS Route 53",
  "AWS Rekognition",
  "AWS Chime SDK",
  "GitHub Actions",
  "DigitalOcean",
  "Render",
  "Vercel",

  // Tools
  "Git",
  "GitHub",
  "Postman",
  "Cloudinary",
];

function App() {
  return (
    <>
      {/* temp waringing label */}
      <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 shadow-lg backdrop-blur-xl">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

          <div className="min-w-0">
            <p className="text-sm font-medium">Portfolio under redesign</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Some sections or features may be incomplete or temporarily
              unavailable while I'm updating the site.
            </p>
          </div>
        </div>
      </div>

      <Hero />
      <Experience />
      <Projects />

      {/* <!-- div added for "Back to Top" button funtioning --> */}
      <div className="back-to-top">
        {/* <!--skill section  --> */}
        <section id="skills">
          <h2 className="px-6 text-2xl md:text-4xl">Skills I've Acquired.</h2>

          <p className="text-muted-foreground px-6">
            Throughout the years i have gained a lot of knowledge and have been
            constantly practicing and applying it to master coding. In my free
            time, I work on side projects,which have greatly improved my
            understanding of how code works.
          </p>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 gap-y-8 justify-between mt-20 px-6">
            {skills.map((skill) => (
              <li key={skill} className="list-item text-primary px-5 py-3 bg-muted/20 rounded-2xl md:text-center ">{skill}</li>
            ))}
          </ul>
        </section>



        {/* <!-- contact section --> */}
        <section id="contact" className="px-6">
          <h2>Connect with Me</h2>
          <p className="contact-content">
            If you are looking for a Developer or just want to Connect. Feel
            free to reach out i will try my best to get back to you.
          </p>
          <button>
            <a href="mailto:muhamedrazik061@gmail.com">Say Hello</a>
          </button>
          <h5 className="social">
            My social medias are on left. feel free follow 😁
          </h5>
        </section>

        {/* <!-- back to top button --> */}
        <div className="home-autoscroll">
          <a href="#home">
            <i
              className="fa-solid fa-arrow-up"
              style={{ color: "#ffffff" }}
            ></i>
          </a>
        </div>
      </div>

      <footer>
        Designed and Developed by Muhamed Razik - 2025. |{" "}
        <a href="https://github.com/Muhamed-Razik/portfolio">Source code</a>
      </footer>
    </>
  );
}

export default App;
