import React from "react";
import Hero from "@/sections/Hero";
import { Info } from "lucide-react";
import Experience from "@/sections/Experience";
import Education from "@/sections/Education";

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
      <Education />

      {/* <!-- about section --> */}
      {/* <section id="about">
        <h2>Who am I.</h2>

        <div className="about-me">
          <div className="aboutme-content">
            <p>
              Hello! My name is Muhamed Razik. I'm a 21-year-old intern at
              Luminar Technolab - Calicut, currently focusing on mastering the
              ME(A)RN stack. My goal is to become highly skilled at building
              efficient and scalable web applications.{" "}
              <span>
                I recently graduated in Bachelor of computer Application (BCA)
                from Bangalore North University
              </span>
              .
            </p>
            <br />
            <p>
              My love for coding started after watching actors do cool things
              with code in movies. My first thought was, "Whoa, he looks so
              cool—I want to be like that!" Even though I had an interest in
              coding, I truly started learning at the beginning of my bachelor's
              degree. From that moment, I knew I wanted to be a developer who
              brings cool ideas to life through code. Now, here I am, pushing
              myself to become a master developer.
            </p>
            <br />
            <p>
              What keeps me going is the extreme happiness and excitement I feel
              every time I solve a problem or get my code right. I never get
              bored of that feeling, and it fuels my passion for continuous
              learning.
            </p>
            <br />
            <p>
              My Preferences include minimalism, Dark Theme and Rounded
              typography
            </p>
          </div>
          <div id="aboutme-image">
            <img src="/images/profile photo.jpg" alt="my photo" />
          </div>
        </div>
      </section> */}
      {/* <!-- div added for "Back to Top" button funtioning --> */}
      <div className="back-to-top">
        {/* <!--skill section  --> */}
        <section id="skills">
          <h2>Skills I've Acquired.</h2>

          <p className="skill-content">
            Throughout the years i have gained a lot of knowledge and have been
            constantly practicing and applying it to master coding. In my free
            time, I work on side projects,which have greatly improved my
            understanding of how code works.
          </p>
          <ul className="skill-items">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        {/* <!-- project section --> */}
        <section id="projects">
          <div>
            <h2 className="mb-2">What I've been working on.</h2>
            <p className="text-sm text-amber-400/50 mb-6">
              This section is currently under updation and currently shown are
              old projects
            </p>
          </div>

          {/* <!-- project 1 --> */}
          <div className="projects-section">
            <div className="proj-container proj-odd">
              <div className="page-image">
                <img src="/images/calculator website  image.png" alt="" />
              </div>
              <div className="page-description">
                <div className="description-upper">
                  <h4>Practice project</h4>
                  <h3>Calculator</h3>
                </div>

                <p>
                  This is a fully functional and dynamic calculator built using
                  HTML, CSS, and JavaScript. Unlike basic calculators, this one
                  updates calculations dynamically as you input numbers and
                  operators, making it more intuitive and efficient.
                </p>
                <div className="proj-links">
                  <a href="https://github.com/muhamedrazik-2003/Calculator">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="https://muhamedrazik-2003.github.io/Calculator/">
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ color: "#ffffff" }}
                    ></i>
                  </a>
                </div>
              </div>
            </div>
            {/* <!-- project 2 --> */}
            <div className="proj-container proj-even">
              <div className="page-description description-even">
                <div className="description-upper">
                  <h4>Practice project</h4>
                  <h3>Etch A Sketch</h3>
                </div>
                <p>
                  A dynamic Sketch Pad built with HTML, CSS, and JavaScript,
                  allowing a custom grid up to 100×100. Features include four
                  brush colors,opacity/opaque toggle, a border toggle, and
                  hover/click drawing modes for enhanced control.
                </p>
                <div className="proj-links-even">
                  <a href="https://github.com/muhamedrazik-2003/Etch-a-Sketch">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="https://muhamedrazik-2003.github.io/Etch-a-Sketch/">
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ color: "#ffffff" }}
                    ></i>
                  </a>
                </div>
              </div>
              <div className="page-image">
                <img src="/images/etch a sketch website image.png" alt="" />
              </div>
            </div>
            {/* <!-- project 3 --> */}
            <div className="proj-container proj-odd">
              <div className="page-image">
                <img src="/images/facebook old.jpg" alt="" />
              </div>
              <div className="page-description">
                <div className="description-upper">
                  <h4>Practice project</h4>
                  <h3>Facebook Clone</h3>
                </div>
                <p>
                  Recreation of Old Facebook login page built using HTML and
                  CSS.
                </p>
                <div className="proj-links">
                  <a href="https://github.com/muhamedrazik-2003/FacebookOld">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="https://muhamedrazik-2003.github.io/FacebookOld/">
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ color: "#ffffff" }}
                    ></i>
                  </a>
                </div>
              </div>
            </div>
            {/* <!-- project 4 --> */}
            <div className="proj-container proj-current">
              <div className="page-image proj-img-current">
                <img src="/images/apple clone website.png" alt="" />
              </div>
              <div className="page-description description-current">
                <div className="description-upper">
                  <h4>Currently Working project</h4>
                  <h3>Apple Website Clone</h3>
                </div>
                <p>
                  Working on recreating clone Apple official page using HTML and
                  CSS. Frontend only
                </p>
                <div className="proj-links">
                  {/* <a href=""><i className="fa-brands fa-github"></i></a> */}
                  {/* <a href=""><i className="fa-solid fa-arrow-up-right-from-square" style={{ color: '#ffffff' }}></i></a> */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <!-- contact section --> */}
        <section id="contact">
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
