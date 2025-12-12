const skills = ['Python','Machine Learning','Deep Learning','IoT','Full Stack','Blender','C','Java','Firebase','App Development']

export default function Skills() {
  return (
    <section id="skills" className="py-12 bg-gradient-to-b from-transparent to-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-teal-300">Skills</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((s) => (
            <div 
              key={s} 
              className={`p-4 bg-gray-800 rounded-lg text-center glass border border-yellow-500 
                         transition-transform transform hover:scale-110 hover:-translate-y-2 
                         hover:shadow-2xl cursor-pointer duration-300
                         hover:bg-indigo-500 hover:text-white`}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
