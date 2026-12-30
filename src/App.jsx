import React from "react";
import Hero from "@/sections/Hero";
import { Info } from "lucide-react";
import Experience from "@/sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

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
      <Skills />
      <Contact />

      {/* <!-- div added for "Back to Top" button funtioning --> */}
      <div className="back-to-top">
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
