import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gray-950 text-white flex items-center px-6"
    >
      <motion.div
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* Left Content */}
        <div>
          <p className="text-blue-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Sai Madhav Bhalla
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            A passionate Computer Science graduate focused on creating
            responsive, scalable, and user-friendly web applications using
            modern technologies like React.js, JavaScript, Python, and databases.
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300">
              View Projects
            </button>

            <button className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
            <span className="text-8xl font-bold">
              SB
            </span>
          </div>
        </div>

      </motion.div>
    </section>
  );
}

export default Hero;