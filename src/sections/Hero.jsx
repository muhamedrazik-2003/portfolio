import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import IconPill from "@/components/IconPill";
import { SiGithub, SiInstagram, SiWhatsapp } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import {
  ArrowUpRight,
  CornerRightDown,
  Dot,
  Download,
  FileUser,
  Mail,
  MailSend,
  Menu,
  X,
} from "lucide-react";
import useActiveSection from "@/hooks/useActiveSection";
import { capitalize } from "../utilities/helper";
import Button from "../components/Button";
import TextPill from "../components/TextPill";

const navLinks = [
  { name: "experience", href: "#experience" },
  { name: "education", href: "#education" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "contact", href: "#contact" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/MuhamedRazik" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/muhamed-razik/" },
  { name: "Instagram", href: "https://www.instagram.com/mohd__raziq/" },
];

function Hero() {
  const [pillStyle, setPillStyle] = useState({});
  const [hoveredLink, setHoveredLink] = useState(null);
  const [navbarIsHidden, setNavbarIsHidden] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePillStyle, setMobilePillStyle] = useState({});

  const heroSectionRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef({});

  const mobileNavRef = useRef(null);
  const mobileLinkRefs = useRef({});

  const sectionIds = navLinks.map((navLink) => navLink.href.slice(1));
  const activeSection = useActiveSection({ sectionIds });

  useLayoutEffect(() => {
    const activeElement = linkRefs.current[activeSection];

    if (activeElement) {
      setPillStyle({
        width: activeElement.offsetWidth,
        transform: `translateX(${activeElement.offsetLeft}px)`,
      });
    }
  }, [activeSection]);

  useLayoutEffect(() => {
    if (!mobileMenuOpen) return;

    const activeElement = mobileLinkRefs.current[activeSection];

    if (activeElement) {
      setMobilePillStyle({
        width: activeElement.offsetWidth,
        height: activeElement.offsetHeight,
        transform: `translateY(${activeElement.offsetTop}px)`,
      });
    }
  }, [activeSection, mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavbarIsHidden(!entry.isIntersecting);
      },
      {
        threshold: 0,
      },
    );

    const heroSection = heroSectionRef.current;

    if (heroSection) observer.observe(heroSection);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        ref={heroSectionRef}
        id="home"
        className="w-full max-w-6xl px-6 md:px-20 mt-12 md:mt-30 relative mx-auto"
      >
        {/*desktop navigation tab */}
        <div
          className={`
           hidden md:block md:fixed left-1/2 top-6
           -translate-x-1/2 rounded-full
           bg-muted/50 px-2 py-2 backdrop-blur-2xl
           shadow-[0_4px_12px_rgba(0,0,0,0.4),0_12px_32px_rgba(0,0,0,0.08)]
           transition-all duration-300 ease-out
           ${
             navbarIsHidden
               ? "translate-y-0 opacity-100"
               : "-translate-y-[20px] opacity-0 pointer-events-none"
           }
  `}
        >
          <nav
            ref={navRef}
            className="relative flex items-center gap-2 text-sm font-medium"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              const isHovered = hoveredLink === link.name;

              const isRaised = (isActive && hoveredLink === null) || isHovered;

              return (
                <a
                  key={link.name}
                  ref={(el) => (linkRefs.current[link.name] = el)}
                  href={link.href}
                  // onClick={() => setActiveLink(link.name)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`relative z-10 rounded-full px-4 py-2 transition-colors ${isRaised ? "hover:scale-105 text-foreground transition-transform duration-200 ease-in-out" : "scale-100 text-muted-foreground"} ${isHovered && !isActive && "hover:bg-muted/50"} ${isActive && hoveredLink === null && "scale-105"}`}
                >
                  {capitalize(link.name)}
                </a>
              );
            })}

            <div
              className="absolute inset-y-0 left-0 rounded-full bg-primary/50 transition-all duration-200 ease-in-out"
              style={pillStyle}
            />
          </nav>
        </div>

        {/* Mobile navigation */}
        <div className="mb-6 md:hidden absolute right-5">
          <a href="#home">
            <img id="logo" src="/favicon.png" width="50px" alt="" />
          </a>
        </div>

        {navbarIsHidden && (
          <div className="md:hidden">
            {/* Menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={mobileMenuOpen}
              className="
                fixed right-5 top-5 z-[60]
                flex items-center gap-3
                rounded-full border border-white/40
                bg-muted/70 p-3
                text-foreground backdrop-blur-2xl
                shadow-[0_4px_12px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.08)]
                transition-all duration-200
              "
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {/* Backdrop */}
            {mobileMenuOpen && (
              <div
                className="fixed inset-0 z-40 bg-background/20 backdrop-blur-[3px]"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />
            )}

            {/* Navigation panel */}
            <div
              className={`
              fixed right-5 top-20 z-50
              w-[min(280px,calc(100vw-40px))]
              rounded-3xl border border-white/40
              bg-muted/80 p-3 backdrop-blur-2xl
              shadow-[0_8px_30px_rgba(0,0,0,0.12)]
              transition-all duration-200 ease-out
              ${
                mobileMenuOpen
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-95 opacity-0"
              }
            `}
              onClick={(event) => event.stopPropagation()}
              aria-hidden={!mobileMenuOpen}
            >
              <nav
                ref={mobileNavRef}
                aria-label="Mobile navigation"
                className="relative flex flex-col gap-1"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.name;

                  return (
                    <a
                      key={link.name}
                      ref={(el) => (mobileLinkRefs.current[link.name] = el)}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                relative z-10 rounded-full px-4 py-3
                text-sm font-medium transition-colors duration-200
                ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
              `}
                    >
                      {capitalize(link.name)}
                    </a>
                  );
                })}

                {/* Sliding active indicator */}
                <div
                  className="
                  absolute left-0 top-0 z-0
                  h-11 rounded-full bg-primary/20
                  transition-all duration-300 ease-in-out
                "
                  style={mobilePillStyle}
                />
              </nav>
            </div>
          </div>
        )}

        {/* hero section main contents */}
        <div className="space-y-8 md:space-y-6">
          <div className="flex flex-col md:flex-row flex-wrap md:items-center gap-x-1 gap-y-2 text-lg text-muted-foreground">
            <span className="text-foreground">Muhamed Razik</span>
            <Dot className="w-7 h-7 shrink-0 hidden md:block" />
            <span>Full Stack Developer</span>
            <Dot className="w-7 h-7 shrink-0 hidden md:block" />
            <span>Ajman, UAE</span>
            <Dot className="w-7 h-7 shrink-0 text-green-700 animate-pulse hidden md:block" />
            <span className="text-green-600 md:text-muted-foreground">
              Available to join immediately
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl">
            I build web apps,
            <br /> from interface to deployment.
          </h1>
          <p className="text-muted-foreground mt-12 md:mt-8 max-w-xl">
            I've built real-time chat and video calling for a film production
            platform, and an online store with Stripe payments for a flower
            retailer, alongside one other developer.
          </p>

          <div className="flex items-center gap-4">
            <Button href="#projects" icon={CornerRightDown}>
              View Projects
            </Button>

            <Button disabled iconPosition="right" variant="secondary">
              View Resume
            </Button>
          </div>

          <div className="flex items-center gap-6 md:hidden">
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
              link={"https://github.com/muhamedrazik-2003"}
              Icon={Mail}
              label={"Email"}
              labelside="left"
            />
            <IconPill
              link={"https://wa.me/971568242328"}
              Icon={SiWhatsapp}
              label={"WhatsApp"}
              labelside="left"
            />
            <IconPill
              link={"https://www.instagram.com/mohd__raziq"}
              Icon={SiInstagram}
              label={"Instagram"}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              "React",
              "JavaScript",
              "Node.js",
              "Express",
              "MongoDB",
              "AWS",
            ].map((skill) => (
              <TextPill
                key={skill}
                size="sm"
                variant="outline"
                className="pointer-events-none"
              >
                {skill}
              </TextPill>
            ))}
          </div>
        </div>

        {/* left floating bar */}
        <div className="hidden md:flex flex-col fixed top-8 left-8 bottom-8 justify-between">
          <div className="">
            <a href="#home">
              <img id="logo" src="/favicon.png" width="36px" alt="" />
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

        {/* right floating bar */}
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

        {/* background typography */}
        <div className="text-[130px] md:text-[280px] absolute -rotate-90 md:rotate-0 top-25  md:-top-30 -left-25 md:-left-20 opacity-4  text-muted-foreground/50 font-bebas select-none pointer-events-none -z-1000">MUHAMED</div>
        <div className="text-[130px] md:text-[280px] absolute -rotate-90 md:rotate-0 bottom-10 md:-bottom-30 -right-5 md:-right-20 opacity-4  text-muted-foreground/50 font-bebas select-none pointer-events-none -z-1000">RAZIK</div>
      </header>
    </>
  );
}

export default Hero;
