import React, { useLayoutEffect, useRef, useState } from "react";
import IconPill from "../components/IconPill";
import { SiGithub, SiInstagram, SiWhatsapp } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import { FileUser, MailSend } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/MuhamedRazik" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/muhamed-razik/" },
  { name: "Instagram", href: "https://www.instagram.com/mohd__raziq/" },
];

function Hero() {
  const [activeLink, setActiveLink] = useState("About");
  const [pillStyle, setPillStyle] = useState({});
  const [hoveredLink, setHoveredLink] = useState(null);

  const navRef = useRef(null);
  const linkRefs = useRef({});

  useLayoutEffect(() => {
    const activeElement = linkRefs.current[activeLink];

    if (activeElement) {
      setPillStyle({
        width: activeElement.offsetWidth,
        transform: `translateX(${activeElement.offsetLeft}px)`,
      });
    }
  }, [activeLink]);

  return (
    <>
      <header id="home" className="w-full max-w-6xl px-4">
        <div className="hidden md:block md:fixed left-1/2 top-8 -translate-x-1/2 rounded-full bg-muted/50 px-2 py-2 backdrop-blur-2xl shadow-[0_4px_12px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.08)]">
          <nav
            ref={navRef}
            className="relative flex items-center gap-2 text-sm font-medium"
          >
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              const isHovered = hoveredLink === link.name;

              const isRaised = (isActive && hoveredLink === null) || isHovered;

              return (
                <a
                  key={link.name}
                  ref={(el) => (linkRefs.current[link.name] = el)}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`relative z-10 rounded-full px-4 py-2 transition-colors ${isRaised ? "hover:scale-105 text-foreground transition-transform duration-200 ease-in-out" : "scale-100 text-muted-foreground/50"} ${isHovered && !isActive && "hover:bg-muted/50"} ${isActive && hoveredLink === null && "scale-105"}`}
                >
                  {link.name}
                </a>
              );
            })}

            <div
              className="absolute inset-y-0 left-0 rounded-full bg-primary/50 transition-all duration-300 ease-in-out"
              style={pillStyle}
            />
          </nav>
        </div>

        <div className="hidden md:flex flex-col fixed top-8 left-8 bottom-8 justify-between">
          <div className="">
            <a href="#home">
              <img
                id="logo"
                src="./images/razik logo (black).png"
                width="40px"
                alt=""
              />
            </a>
          </div>

          <div className="flex flex-col items-center gap-8">
            <IconPill
              link={"https://github.com/muhamedrazik-2003"}
              Icon={SiGithub}
              label={"Github"}
            />
            <IconPill
              link={"https://www.linkedin.com/in/muhamed-razik"}
              Icon={SlSocialLinkedin}
              label={"LinkedIn"}
            />
            <IconPill
              link={"https://www.instagram.com/mohd__raziq"}
              Icon={SiInstagram}
              label={"Instagram"}
            />

            <div
              className={`w-[2px] rounded-full h-40 bg-muted-foreground/50`}
            />
          </div>
        </div>

        <div className="hidden md:flex flex-col fixed top-8 right-8 bottom-8 justify-between">
          <div className="flex flex-col items-center gap-8">
             <div
              className={`w-[2px] rounded-full h-40 bg-muted-foreground/50`}
            />

            <IconPill
              link={"https://wa.me/971568242328"}
              Icon={SiWhatsapp}
              label={"WhatsApp"}
              labelside="left"
            />
            <IconPill
              link={"https://github.com/muhamedrazik-2003"}
              Icon={MailSend}
              label={"Email"}
              labelside="left"
            />

            <IconPill
              link={"https://github.com/muhamedrazik-2003"}
              Icon={FileUser}
              label={"Resume"}
              labelside="left"
            />
          </div>
        </div>
      </header>

      {/* <!-- left and right fixed section --> */}

      {/* <div className="right-fixed">
        <ul>
          <li id="vertical">_____________________</li>
          <li id="email">
            <a href="mailto:muhamedrazik061@gmail.com">
              <i className="fa-regular fa-envelope"></i>
            </a>
          </li>
        </ul>
        cv button container
        <div className="cv-section">
          <a id="cv" href="">
            CV
          </a>
        </div>
      </div> */}
    </>
  );
}

export default Hero;
