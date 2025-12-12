export default function Timeline() {
  const items = [
    {
      title: "Altruisty Internship",
      img: "/projects/al2.jpg",
      desc: "Worked as a Full-Stack Intern at Altruisty for 2 months, where I built and optimized web applications using Java, React.js, HTML, CSS, and Tailwind CSS. I gained practical experience in developing interactive UI components, writing efficient backend logic, integrating APIs, and delivering responsive, production-ready interfaces."
    },
    {
      title: "Sairam Techno Incubator Internship",
      img: "/projects/st3.webp",
      bg: "white",
      desc: "Completed a one-month App Development internship at Sairam Techno Incubator, where I utilized Figma for UI/UX prototyping, MIT App Inventor for block-based mobile app development, and Google Teachable Machine for integrating machine learning models into mobile applications. Gained experience in app workflow design, user testing, component structuring, and developing interactive app features."
    },
    {
      title: "NSS Camp - Leadership",
      img: "/projects/nss1.jpeg",
      desc: "Actively engaged in NSS (National Service Scheme), contributing to community welfare through awareness initiatives, medical camps, and Aadhaar name correction/editing drives. I took the lead in assisting vulnerable individuals, coordinated on-ground support activities, and conducted surveys to understand community needs, which were later submitted to the Government of India portal for policy and welfare analysis."
    },
    {
      title: "App Development Class",
      img: "/projects/fw1.jpeg",
      desc: "Using the knowledge acquired from my time at Sairam Techno Incubator, I conducted app development workshops for my classmates. I trained them on creating intuitive app interfaces using Figma, building functional mobile applications through MIT App Inventor, and incorporating machine learning capabilities using Teachable Machine. The sessions included project-based learning, debugging practice, UI/UX fundamentals, and guidance on deploying fully working mobile apps. This initiative not only enhanced their technical skills but also improved my experience in teaching, coordination, and peer mentorship."
    }
  ];

  return (
    <section id="timeline" className="py-12 bg-gradient-to-b from-transparent to-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-teal-300 mb-6">Experience & Leadership</h2>

        <div className="mt-8 space-y-10">
          {items.map((i) => (
            <div
              key={i.title}
              className="group bg-gray-800 p-6 rounded-xl border border-gray-700 transition-all"
            >
              <h3 className="text-2xl font-semibold text-white">{i.title}</h3>

              {/* ===== Gradient Border (outer) -> Image (inner) -> Hover glow (absolute) ===== */}
              <div className="relative mt-4 rounded-xl">
                {/* outer wrapper provides visible gradient border via padding */}
                <div className="rounded-xl p-[5px] bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400">
                  {/* inner box holds image and background */}
                  <div className={`rounded-lg overflow-hidden ${i.bg === "white" ? "bg-white" : "bg-gray-900"}`}>
                    <img
                      src={i.img}
                      alt={i.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* glow layer shown on hover (does not block border because it's positioned above with pointer-events-none) */}
                <div className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-1 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-xl blur-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400/60 opacity-80"></div>
                </div>
              </div>

              <p className="text-gray-300 mt-4 leading-relaxed">{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
