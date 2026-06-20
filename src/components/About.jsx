import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="bg-black text-white py-20 px-6">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">
          About <span className="text-blue-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              Full Stack Developer & Software Engineer
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              I am a Computer Science graduate with a strong interest in
              Full Stack Web Development, Software Engineering, and creating
              real-world applications.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              I enjoy solving problems, writing clean code, and continuously
              learning modern technologies like React.js, JavaScript, Python,
              databases, and cloud tools.
            </p>

            <button className="bg-blue-500 hover:bg-blue-600 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300">
              Download Resume
            </button>
          </div>

          {/* Right Side - Information Cards */}
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
              <h4 className="text-blue-400 text-xl font-bold">
                Education
              </h4>
              <p className="text-gray-400 mt-2">
                B.Tech in Computer Science
              </p>
            </div>

            <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
              <h4 className="text-blue-400 text-xl font-bold">
                Experience
              </h4>
              <p className="text-gray-400 mt-2">
                Fresher | Building Projects
              </p>
            </div>

            <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
              <h4 className="text-blue-400 text-xl font-bold">
                Skills
              </h4>
              <p className="text-gray-400 mt-2">
                React, JavaScript, Python, SQL
              </p>
            </div>

            <div className="bg-gray-900 p-5 rounded-xl shadow-lg">
              <h4 className="text-blue-400 text-xl font-bold">
                Location
              </h4>
              <p className="text-gray-400 mt-2">
                Punjab, India
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;