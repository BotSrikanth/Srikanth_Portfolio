import { useState } from "react";
import "../styles/index.css"; // We'll add custom CSS here

export default function Hero() {
  const [animate, setAnimate] = useState(false);

  const handleClick = () => {
    setAnimate(true);
    setTimeout(() => setAnimate(false), 2000);
  };

  return (
    <section className="min-h-[60vh] flex items-center" id="hero">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold">Hi There, I'm Srikanth</h1>
          <p className="mt-4 text-gray-300 max-w-xl">
            Aspiring AI & Data Science professional pursuing B.Tech, skilled in Machine Learning, Deep Learning, IoT, and Full-Stack Development, focused on turning data into actionable insights.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="#projects" className="px-6 py-2 border border-yellow-400 rounded-lg hover:bg-indigo-500 transition">See Projects</a>
            <a href="/resume.pdf" download="Srikanth_Resume.pdf" className="px-6 py-2 border border-yellow-400 rounded-lg hover:bg-indigo-500 transition">Resume</a>
          </div>
        </div>
        <div 
          onClick={handleClick} 
          className={`w-60 h-60 rounded-full overflow-hidden ring-4 ring-teal-400 cursor-pointer 
                      transition-transform duration-2000 perspective ${animate ? "spinY" : ""}`}
        >
          <img src="/profile.jpeg" alt="profile" className="object-cover w-full h-full"/>
        </div>
      </div>
    </section>
  );
}
