import { TriangleAlert } from "lucide-react";
import React from "react";

function Projects() {
  return (
    <section
      id="projects"
      className="w-full max-w-6xl px-6 md:px-20 mt-30 mx-auto space-y-10"
    >
      <h2 className="font-semibold tracking-tight text-3xl md:text-4xl">
        Projects.
      </h2>
      <div className="text-amber-700 flex items-center gap-2 bg-amber-950/50 px-4 py-2 rounded-2xl border border-amber-800">
        <TriangleAlert />
        <p>
          This section is under redesigning . the shown projects here are old
          frontend only projects, They will be updated with latest projects soon
        </p>
      </div>
      <article>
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
          <div className="proj-container proj-odd">
            <div className="page-image">
              <img src="/images/etch a sketch website image.png" alt="" />
            </div>
            <div className="page-description">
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
                Recreation of Old Facebook login page built using HTML and CSS.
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
          <div className="proj-container proj-odd">
            <div className="page-image">
              <img src="/images/apple clone website.png" alt="" />
            </div>
            <div className="page-description">
              <div className="description-upper">
                <h4>Currently Working project</h4>
                <h3>Apple Website Clone</h3>
              </div>
              <p>
                Working on recreating clone Apple official page using HTML and
                CSS. Frontend only
              </p>
              <div className="proj-links">
                <a href="">
                  <i className="fa-brands fa-github"></i>
                </a>
                <a href="">
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    style={{ color: "#ffffff" }}
                  ></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Projects;
