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

function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-6xl px-6 md:px-20 mt-30 mx-auto space-y-10"
    >
      <h2 className="font-semibold tracking-tight text-3xl md:text-4xl">
        Skills I've Acquired.
      </h2>

      <p className="text-muted-foreground">
        Throughout the years i have gained a lot of knowledge and have been
        constantly practicing and applying it to master coding. In my free time,
        I work on side projects,which have greatly improved my understanding of
        how code works.
      </p>
      <div className="flex gap-4 justify-center items-center mt-20 flex-wrap">
        {skills.map((skill) => (
          <div
            key={skill}
            className="text-primary px-4 py-2 bg-muted/20 rounded-full md:text-center hover:-translate-y-1 transition-all duration-50 hover:shadow-[0px_1px_2px_rgb(147,51,234)] ease-in-out cursor-default"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
