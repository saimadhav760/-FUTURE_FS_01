function Skills() {
  const skills = [
    {
      title: "Programming Languages",
      items: ["JavaScript", "Python", "Java", "SQL"],
    },
    {
      title: "Frontend Development",
      items: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Express.js", "Flask", "REST APIs"],
    },
    {
      title: "Database & Tools",
      items: ["MongoDB", "MySQL", "Git", "GitHub", "Postman"],
    },
  ];

  return (
    <section id="skills" className="bg-gray-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">
          My <span className="text-blue-400">Skills</span>
        </h2>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl p-6 shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-4">
                {skill.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 px-4 py-2 rounded-full text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;