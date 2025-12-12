const projects = [
  {
    title: "Law-Bot",
    desc: "LawBot is an AI-driven legal assistance application designed to simplify access to essential legal information. Using advanced NLP, it interprets user queries, analyzes relevant legal data, and delivers accurate, confidential guidance instantly. The platform enhances legal awareness, supports informed decision-making, and ensures secure, user-friendly access to reliable legal insights anytime, anywhere.",
    images: ["/lw1.jpeg", "/lw2.jpeg", "/lw3.jpeg", "/lw4.jpeg"]
  },
  {
    title: "Eco Pow",
    desc: "EcoPow converts organic and plastic waste into clean energy through anaerobic digestion and gasification. Organic waste produces biogas, while polyethylene generates syngas. Both fuels are combusted to drive turbines for electricity generation. The system reduces landfill burden, recovers energy, and promotes sustainable, efficient waste-to-power management.",
    images: ["/ep1.png", "/ep2.jpeg", "/ep3.png", "/ep4.jpeg"]
  },
  {
    title: "IOT Based Smart Attendance",
    desc: "This project integrates an ESP8266-based IoT trigger with a Flask backend to initiate a deep-learning face recognition system. The model performs real-time, high-accuracy identification, while attendance records are securely stored in Firebase. The solution provides a seamless, scalable, and contactless attendance automation system for academic and organizational environments.",
    images: ["/iot1.jpeg", "/iot2.jpeg", "/iot3.png", "/iot4.png"]
  },
  {
    title: "TruVerse",
    desc: "Truth Verse is an AI-powered gamified misinformation awareness platform that presents real and AI-generated fake news in competitive quiz formats. By challenging users to identify authentic information, it enhances media literacy, promotes critical thinking, and equips individuals to detect misinformation effectively, fostering informed decision-making in the digital era.",
    images: ["/tv1.jpeg", "/tv2.jpeg", "/tv3.jpeg", "/tv4.jpeg"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-teal-300 mb-8">Projects</h2>

        {projects.map((p) => (
          <div key={p.title} className="mb-16 pb-8 border-b border-gray-700">

            {/* ---- FIXED SMOOTH INFINITE SLIDER ---- */}
            <div className="overflow-hidden w-full">
              <div className="flex gap-4 animate-scroll-smooth">
                {[...p.images, ...p.images].map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="image"
                    className="w-100 h-80 object-contain rounded-xl border border-gray-700 bg-gray-900 p-2 flex-shrink-0"
                  />
                ))}
              </div>
            </div>

            {/* DESCRIPTION */}
            <h3 className="text-xl font-semibold mt-6">{p.title}</h3>
            <p className="text-gray-300 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
