function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Contact <span className="text-blue-400">Me</span>
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Have a project, internship, or job opportunity? Feel free to contact me.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side - Contact Info */}
          <div className="space-y-6">

            <div className="bg-gray-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-400">
                📧 Email
              </h3>
              <p className="text-gray-300 mt-2">
                saimadhavbhalla70@gmail.com
              </p>
            </div>

            <div className="bg-gray-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-400">
                📍 Location
              </h3>
              <p className="text-gray-300 mt-2">
                Patiala,Punjab, India
              </p>
            </div>

            <div className="bg-gray-900 p-5 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-400">
                💼 LinkedIn
              </h3>
              <p className="text-gray-300 mt-2">
                https://www.linkedin.com/in/sai-madha-bhalla/
              </p>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <form className="bg-gray-900 p-8 rounded-xl space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-gray-800 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-gray-800 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-gray-800 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;