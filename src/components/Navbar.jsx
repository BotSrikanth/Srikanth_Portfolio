export default function Navbar(){
  return (
    <nav className="fixed w-full z-40 top-0 backdrop-blur bg-black/40 border-b border-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-white font-bold text-lg">Srikanth Portfolio</div>
        <div className="hidden md:flex space-x-6 text-gray-300">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#timeline" className="hover:text-white">Experience</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </nav>
  )
}
