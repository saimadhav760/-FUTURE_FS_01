function Resume() {
  return (
    <section className="bg-gray-950 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          My <span className="text-blue-400">Resume</span>
        </h2>

        <p className="text-gray-400 text-lg mb-8">
          Download my resume to know more about my education,
          technical skills, projects, and career objectives.
        </p>

        <a
          href="/resume.pdf"
          download
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition duration-300"
        >
          Download Resume
        </a>

      </div>
    </section>
  );
}

export default Resume;