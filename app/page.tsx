import { Mail, ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    name: "FixMate",
    description:
      "A full-stack platform connecting customers with technicians for smart device and home appliance repair services.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Express.js", "Stripe"],
    live: "https://fixmate-client-puce.vercel.app/",
    github: "https://github.com/Faiazrahman07/Fixmate-client",
  },
  {
    name: "FitLog",
    description:
      "A fitness tracking web application that helps users manage fitness activities and track their records.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://fit-check-five-tawny.vercel.app/",
    github: "https://github.com/Faiazrahman07/Fit-check",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <h1 className="text-xl font-bold tracking-wide">
          Faiaz<span className="text-blue-500">.</span>
        </h1>

        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-6">
        <p className="mb-4 text-blue-400">Hello, I'm</p>

        <h2 className="text-5xl font-bold leading-tight md:text-7xl">
          Faiaz Rahman
        </h2>

        <h3 className="mt-4 text-2xl font-semibold text-gray-400 md:text-4xl">
          Junior Full-Stack Developer
        </h3>

        <p className="mt-6 max-w-2xl leading-7 text-gray-400">
          I build modern, responsive, and user-friendly web applications
          using React, Next.js, TypeScript, and Node.js. I enjoy learning
          new technologies and solving real-world problems through code.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-700"
          >
            View My Projects
          </a>

          <a
            href="https://github.com/Faiazrahman07"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-700 px-6 py-3 transition hover:bg-gray-900"
          >
            GitHub
          </a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-6 text-3xl font-bold">About Me</h2>

        <p className="max-w-3xl leading-8 text-gray-400">
          I am an Information and Communication Technology student at
          Noakhali Science and Technology University with a strong interest
          in full-stack web development. I have experience building web
          applications using modern frontend and backend technologies.
          My goal is to become a skilled software developer and
          contribute to impactful projects.
        </p>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">Technical Skills</h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {[
            "JavaScript",
            "TypeScript",
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Tailwind CSS",
            "HTML5",
            "CSS3",
            "Git",
            "GitHub",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-gray-800 bg-[#111111] px-5 py-4 text-center text-gray-300 transition hover:border-blue-500"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">Featured Projects</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="rounded-2xl border border-gray-800 bg-[#111111] p-6 transition hover:border-blue-500"
            >
              <div className="mb-4 flex items-center gap-3">
                <Code2 className="text-blue-500" />
                <h3 className="text-xl font-semibold">{project.name}</h3>
              </div>

              <p className="mb-5 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-gray-800 px-3 py-1 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-5">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
                >
                  Live Demo <ExternalLink size={16} />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 hover:text-white"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-6 text-3xl font-bold">Let's Connect</h2>

        <p className="mb-8 max-w-xl leading-7 text-gray-400">
          I am interested in internship opportunities and collaborating
          on exciting web development projects. Feel free to contact me.
        </p>

        <div className="flex flex-wrap gap-5">
          <a
            href="mailto:faiazrahman332@gmail.com"
            className="flex items-center gap-2 text-gray-300 hover:text-blue-400"
          >
            <Mail size={18} /> Email
          </a>

          <a
            href="https://github.com/Faiazrahman07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/faiaz-rahman-91093539b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Faiaz Rahman. All rights reserved.
      </footer>
    </main>
  );
}