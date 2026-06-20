function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white py-6 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Logo */}
        <h2 className="text-xl font-bold text-blue-400">
          Sai Madhav Bhalla
        </h2>

        {/* Copyright */}
        <p className="text-gray-400 text-center">
          © {year} Sai Madhav Bhalla. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex gap-4 text-lg">
          <a 
            href="https://github.com/saimadhav760"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a 
            href="https://www.linkedin.com/in/sai-madha-bhalla/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;