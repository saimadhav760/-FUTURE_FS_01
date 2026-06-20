function Projects() {
  const projects = [
    {
      title: "Library Management System",
      description:
        "A Java-based desktop application for managing books, students, and issue/return records using MySQL database.",
      tech: ["Java", "MySQL", "JDBC"],
      github: "#",
      demo: "#",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A modern responsive portfolio website built with React.js and Tailwind CSS to showcase my skills and projects.",
      tech: ["React.js", "JavaScript", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
    {
  title: "Real-Time Chat Application",
  description:
    "A real-time chat application that allows users to send and receive messages instantly with a responsive and user-friendly interface.",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
  github: "#",
  demo: "#",
},
  ];

  return (
    <section id="projects" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">
          My <span className="text-blue-400">Projects</span>
        </h2>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl p-6 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-4 py-2 rounded-lg"
                >
                  Live Demo
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;