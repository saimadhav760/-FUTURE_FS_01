import { FaBars } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gray-900 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-400">
          Sai Madhav Bhalla
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg">
  <li>
    <a href="#home" className="hover:text-blue-400">
      Home
    </a>
  </li>

  <li>
    <a href="#about" className="hover:text-blue-400">
      About
    </a>
  </li>

  <li>
    <a href="#skills" className="hover:text-blue-400">
      Skills
    </a>
  </li>

  <li>
    <a href="#projects" className="hover:text-blue-400">
      Projects
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-blue-400">
      Contact
    </a>
  </li>
</ul>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-2xl">
          <FaBars />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;